import { CrossScopePrivilege } from '@servicenow/sdk/core'

// The app reads these tables. It opens and updates incidents, and its flow opens and updates problems.

CrossScopePrivilege({
    $id: Now.ID['write-incident'],
    status: 'allowed',
    operation: 'write',
    targetName: 'incident',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

CrossScopePrivilege({
    $id: Now.ID['read-incident'],
    status: 'allowed',
    operation: 'read',
    targetName: 'incident',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

CrossScopePrivilege({
    $id: Now.ID['read-change'],
    status: 'allowed',
    operation: 'read',
    targetName: 'change_request',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

CrossScopePrivilege({
    $id: Now.ID['read-ci-relations'],
    status: 'allowed',
    operation: 'read',
    targetName: 'cmdb_rel_ci',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

CrossScopePrivilege({
    $id: Now.ID['read-affected-cis'],
    status: 'allowed',
    operation: 'read',
    targetName: 'task_ci',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

CrossScopePrivilege({
    $id: Now.ID['read-ci'],
    status: 'allowed',
    operation: 'read',
    targetName: 'cmdb_ci',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

// The platform functions the app calls. Declared here so nobody sees permission messages on first use.

CrossScopePrivilege({
    $id: Now.ID['api-properties'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'Glide API: properties',
    targetScope: 'global',
    targetType: 'scriptable',
})

CrossScopePrivilege({
    $id: Now.ID['api-insert'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'GlideRecord.insert',
    targetScope: 'global',
    targetType: 'scriptable',
})

CrossScopePrivilege({
    $id: Now.ID['api-update'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'GlideRecord.update',
    targetScope: 'global',
    targetType: 'scriptable',
})

CrossScopePrivilege({
    $id: Now.ID['api-set-value'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'GlideRecord.setValue',
    targetScope: 'global',
    targetType: 'scriptable',
})

CrossScopePrivilege({
    $id: Now.ID['api-delete'],
    status: 'allowed',
    operation: 'execute',
    targetName: 'GlideRecord.deleteRecord',
    targetScope: 'global',
    targetType: 'scriptable',
})

CrossScopePrivilege({
    $id: Now.ID['read-problem'],
    status: 'allowed',
    operation: 'read',
    targetName: 'problem',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

CrossScopePrivilege({
    $id: Now.ID['create-problem'],
    status: 'allowed',
    operation: 'create',
    targetName: 'problem',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

CrossScopePrivilege({
    $id: Now.ID['write-problem'],
    status: 'allowed',
    operation: 'write',
    targetName: 'problem',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

CrossScopePrivilege({
    $id: Now.ID['create-incident'],
    status: 'allowed',
    operation: 'create',
    targetName: 'incident',
    targetScope: 'global',
    targetType: 'sys_db_object',
})
