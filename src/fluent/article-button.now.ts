import { CrossScopePrivilege, ScriptInclude, UiAction } from '@servicenow/sdk/core'
import { investigator } from './roles.now'

// When an incident is repaired and its cause is known, one button prepares a draft in the Known Error base.
// Created by hand in the instance, then brought here with the same IDs.
ScriptInclude({
    $id: Now.ID['article-writer'],
    name: 'ArticleWriter',
    description: 'Prepares a draft knowledge article from a repaired incident and the change that caused it',
    script: Now.include('../knowledge/article-writer.js'),
    accessibleFrom: 'package_private',
    protectionPolicy: 'read',
    active: true,
})

UiAction({
    $id: Now.ID['prepare-article-button'],
    table: 'incident',
    name: 'Prepare article',
    actionName: 'x_2057823_whatchg_article',
    hint: 'Write a draft knowledge article from this incident and its cause',
    condition: 'new ArticleWriter().canPrepare(current)',
    active: true,
    showInsert: false,
    showUpdate: true,
    form: { showButton: true },
    roles: [investigator],
    order: 60,
    script: Now.include('../knowledge/prepare-article.js'),
})

CrossScopePrivilege({
    $id: Now.ID['read-article'],
    status: 'allowed',
    operation: 'read',
    targetName: 'kb_knowledge',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

CrossScopePrivilege({
    $id: Now.ID['create-article'],
    status: 'allowed',
    operation: 'create',
    targetName: 'kb_knowledge',
    targetScope: 'global',
    targetType: 'sys_db_object',
})
