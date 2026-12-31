import { action, Flow, trigger, wfa } from '@servicenow/sdk/automation'

// Runs as system because the person who decides may not be allowed to create problems.
export const openProblem = Flow(
    {
        $id: Now.ID['open-problem-flow'],
        name: 'What Changed: open the problem',
        description: 'When a suspect becomes the cause, opens a problem, or reuses the one its incident already has',
        runAs: 'system',
    },
    // The flow fills "problem" itself, so the condition stops it from starting again.
    wfa.trigger(
        trigger.record.updated,
        { $id: Now.ID['open-problem-trigger'] },
        {
            table: 'x_2057823_whatchg_suspect',
            condition: 'decision=cause^problemISEMPTY',
            run_flow_in: 'background',
            trigger_strategy: 'unique_changes',
        }
    ),
    // any: the SDK does not know the fields of our own table inside a flow.
    (params: any) => {
        const existing = wfa.action(
            action.core.lookUpRecords,
            { $id: Now.ID['open-problem-look-up'] },
            {
                table: 'problem',
                conditions: `active=true^first_reported_by_task=${wfa.dataPill(params.trigger.current.incident.sys_id, 'string')}`,
                max_results: 1,
            }
        )

        wfa.flowLogic.if(
            {
                $id: Now.ID['open-problem-if-none'],
                condition: `${wfa.dataPill(existing.Count, 'integer')}=0`,
                annotation: 'The incident has no open problem yet',
            },
            () => {
                const created = wfa.action(
                    action.core.createRecord,
                    { $id: Now.ID['open-problem-create'] },
                    {
                        table_name: 'problem',
                        values: TemplateValue({
                            short_description: wfa.dataPill(params.trigger.current.problem_title, 'string'),
                            description: wfa.dataPill(params.trigger.current.reason, 'string'),
                            cause_notes: wfa.dataPill(params.trigger.current.reason, 'string'),
                            cmdb_ci: wfa.dataPill(params.trigger.current.changed_ci, 'reference'),
                            first_reported_by_task: wfa.dataPill(params.trigger.current.incident, 'reference'),
                            impact: wfa.dataPill(params.trigger.current.incident.impact, 'integer'),
                            urgency: wfa.dataPill(params.trigger.current.incident.urgency, 'integer'),
                        }),
                    }
                )
                wfa.action(
                    action.core.updateRecord,
                    { $id: Now.ID['open-problem-link-new'] },
                    {
                        table_name: 'x_2057823_whatchg_suspect',
                        record: wfa.dataPill(params.trigger.current, 'reference'),
                        values: TemplateValue({ problem: wfa.dataPill(created.record, 'reference') }),
                    }
                )
            }
        )

        wfa.flowLogic.else(
            { $id: Now.ID['open-problem-else'], annotation: 'Reuse the open problem with the new cause' },
            () => {
                wfa.flowLogic.forEach(
                    wfa.dataPill(existing.Records, 'records'),
                    { $id: Now.ID['open-problem-each'] },
                    (problem) => {
                        wfa.action(
                            action.core.updateRecord,
                            { $id: Now.ID['open-problem-new-cause'] },
                            {
                                table_name: 'problem',
                                record: wfa.dataPill(problem.sys_id, 'reference'),
                                values: TemplateValue({
                                    short_description: wfa.dataPill(params.trigger.current.problem_title, 'string'),
                                    description: wfa.dataPill(params.trigger.current.reason, 'string'),
                                    cause_notes: wfa.dataPill(params.trigger.current.reason, 'string'),
                                    cmdb_ci: wfa.dataPill(params.trigger.current.changed_ci, 'reference'),
                                }),
                            }
                        )
                        wfa.action(
                            action.core.updateRecord,
                            { $id: Now.ID['open-problem-link-existing'] },
                            {
                                table_name: 'x_2057823_whatchg_suspect',
                                record: wfa.dataPill(params.trigger.current, 'reference'),
                                values: TemplateValue({ problem: wfa.dataPill(problem.sys_id, 'reference') }),
                            }
                        )
                    }
                )
            }
        )
    }
)
