import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    'alarm-api': {
                        table: 'sys_ws_definition'
                        id: 'c6b8c9204b6f4c29a98aa64af3075635'
                    }
                    'alarm-api-acl': {
                        table: 'sys_security_acl'
                        id: '351252a92e5c491b98bced24a924eb99'
                    }
                    'alarm-api-post': {
                        table: 'sys_ws_operation'
                        id: '7abfdf12dac8484aae743cb045112593'
                    }
                    'alarm-api-v1': {
                        table: 'sys_ws_version'
                        id: 'eae3f0d18df442389d0900e083d512dd'
                    }
                    'alarm-create': {
                        table: 'sys_security_acl'
                        id: 'f86ae1b71fb244fdaf49d326b1666ef8'
                    }
                    'alarm-delete': {
                        table: 'sys_security_acl'
                        id: '00a62311e5904134aab2e6de1e5377a7'
                    }
                    'alarm-read': {
                        table: 'sys_security_acl'
                        id: '150590220801439094e2313920a73a31'
                    }
                    'alarm-write': {
                        table: 'sys_security_acl'
                        id: 'c550f53618ed4d858f71689e6ee94638'
                    }
                    'api-delete': {
                        table: 'sys_scope_privilege'
                        id: '8a5e8bc4c0c949f68f8a3c6cfb0f84dc'
                    }
                    'api-insert': {
                        table: 'sys_scope_privilege'
                        id: '01447fe0de6b43a4bbd365ae7cd7275b'
                    }
                    'api-properties': {
                        table: 'sys_scope_privilege'
                        id: '09dd060e1bf44e23b178d6551bfefe4f'
                    }
                    'api-set-value': {
                        table: 'sys_scope_privilege'
                        id: '2f2f54a54b814a5494dd3ea966c52386'
                    }
                    'api-update': {
                        table: 'sys_scope_privilege'
                        id: '8e68d5cdc8dd4e25b3003ff9daf300d8'
                    }
                    'article-writer': {
                        table: 'sys_script_include'
                        id: 'd5ca8e7c0f69535454dc4bc530d1b22a'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '1606ba3489f24e61a62e55938b86dee8'
                    }
                    'create-article': {
                        table: 'sys_scope_privilege'
                        id: '212bcabc0f69535454dc4bc530d1b2c7'
                    }
                    'create-incident': {
                        table: 'sys_scope_privilege'
                        id: '675c076ded0e4982a5cb288bfc3b848b'
                    }
                    'create-problem': {
                        table: 'sys_scope_privilege'
                        id: '259924f69c18405580ccebb869eab5ca'
                    }
                    'decision-cause': {
                        table: 'sys_ui_action'
                        id: '32016e58327646a9974424d382dff2aa'
                    }
                    'decision-dismiss': {
                        table: 'sys_ui_action'
                        id: 'f3633d9e9a5142508c584c2e1e433bcc'
                    }
                    'decision-undo': {
                        table: 'sys_ui_action'
                        id: '4e742e1765a041ae8ed03e2a8309d61f'
                    }
                    'demo-affected-database': {
                        table: 'task_ci'
                        id: 'ce2581b886a046a694c97f4cad61cc60'
                    }
                    'demo-app': {
                        table: 'cmdb_ci_appl'
                        id: '13d899f91f0e4db2a5cd3383f09a718b'
                    }
                    'demo-chg-after': {
                        table: 'change_request'
                        id: 'a62e8a4254fd4f278fc447215b9c2a67'
                    }
                    'demo-chg-app': {
                        table: 'change_request'
                        id: '6237b6c41a454279aa1cf2f1ae3cb1ed'
                    }
                    'demo-chg-canceled': {
                        table: 'change_request'
                        id: '477cc0e181a74c859c7ad7a345c5374b'
                    }
                    'demo-chg-database': {
                        table: 'change_request'
                        id: '29626caa698a4cc8971d602e67dbed2a'
                    }
                    'demo-chg-mobile': {
                        table: 'change_request'
                        id: '4c2f8c2cc1c948c2b80585627fa545db'
                    }
                    'demo-chg-old': {
                        table: 'change_request'
                        id: '70ad549a3e7d4b0391d8f95d328dd3c8'
                    }
                    'demo-chg-payroll': {
                        table: 'change_request'
                        id: '4c7e7235bc4b41d1b0b7a5eceb781b2c'
                    }
                    'demo-chg-website': {
                        table: 'change_request'
                        id: '2790854c68744da1bda2d04e985b3dba'
                    }
                    'demo-database': {
                        table: 'cmdb_ci_db_instance'
                        id: '24776aa48eff4de79171ba8df0c5f998'
                    }
                    'demo-incident': {
                        table: 'incident'
                        id: '57d08cba7b214165a52d01c0f86a98e7'
                    }
                    'demo-mobile': {
                        table: 'cmdb_ci_appl'
                        id: '95fa3c2f062643c997ee22e30ffe5834'
                    }
                    'demo-payroll': {
                        table: 'cmdb_ci_appl'
                        id: 'cc0ab7bb62fb44c185ab05aa7499187c'
                    }
                    'demo-rel-app-database': {
                        table: 'cmdb_rel_ci'
                        id: '740681478d5246e38f2fffeb8d3d359d'
                    }
                    'demo-rel-database-server': {
                        table: 'cmdb_rel_ci'
                        id: '6e08d03ad62c42b5add2d83617c46705'
                    }
                    'demo-rel-mobile-website': {
                        table: 'cmdb_rel_ci'
                        id: '6e3200b6c94d46a3afd6b14baa55eaa8'
                    }
                    'demo-rel-website-app': {
                        table: 'cmdb_rel_ci'
                        id: '98c95af20b0e46ec95cf3bcd903a6b75'
                    }
                    'demo-server': {
                        table: 'cmdb_ci_linux_server'
                        id: '77cb55141d6f461ebc89964d70a60634'
                    }
                    'demo-website': {
                        table: 'cmdb_ci_service'
                        id: '9d359af273604d728eebb12be0255afd'
                    }
                    menu: {
                        table: 'sys_app_application'
                        id: '47089e6639a047399dc94d8cfd68a1c0'
                    }
                    'menu-alarms': {
                        table: 'sys_app_module'
                        id: '3c5dc0e6494248a79cec2afd5c4643ea'
                    }
                    'menu-causes': {
                        table: 'sys_app_module'
                        id: '2b7b2996aa2044d2a84f3ceffc2cda35'
                    }
                    'menu-open-incidents': {
                        table: 'sys_app_module'
                        id: '3091e8a6b4844993896c3a24f3d6a79e'
                    }
                    'menu-suspects': {
                        table: 'sys_app_module'
                        id: 'fd9fa953f7d84a6d88b8fab44e2f81e0'
                    }
                    'open-problem-create': {
                        table: 'sys_hub_action_instance_v2'
                        id: '2ea5c29072a745eda390afd96e8998a0'
                    }
                    'open-problem-each': {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: '0603bd91e03e43f89fa11e60df8fb805'
                    }
                    'open-problem-else': {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: '8554002e5a19404bb284c2d93a298e46'
                    }
                    'open-problem-flow': {
                        table: 'sys_hub_flow'
                        id: '01532a1396824069aa1507ff6b967a3c'
                    }
                    'open-problem-if-none': {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: 'a6f76275f7ab4a59ae58d15990668d19'
                    }
                    'open-problem-link-existing': {
                        table: 'sys_hub_action_instance_v2'
                        id: '142c5bc40a424e909e800280c61cdbf1'
                    }
                    'open-problem-link-new': {
                        table: 'sys_hub_action_instance_v2'
                        id: '19ddb837b3a24a99bf904b4899bbb7d2'
                    }
                    'open-problem-look-up': {
                        table: 'sys_hub_action_instance_v2'
                        id: '7c6fb3892d12472fa1bf4e604c410d88'
                    }
                    'open-problem-new-cause': {
                        table: 'sys_hub_action_instance_v2'
                        id: '064e73cf58204982b19ac52f079bbe32'
                    }
                    'open-problem-trigger': {
                        table: 'sys_hub_trigger_instance_v2'
                        id: 'a4477e00413442a19a3f98f5780c2bd5'
                    }
                    'outage-column': {
                        table: 'sp_column'
                        id: '83e40af00f69535454dc4bc530d1b2d5'
                    }
                    'outage-container': {
                        table: 'sp_container'
                        id: 'f6e402f00f69535454dc4bc530d1b277'
                    }
                    'outage-instance': {
                        table: 'sp_instance'
                        id: '07e40af00f69535454dc4bc530d1b2dc'
                    }
                    'outage-row': {
                        table: 'sp_row'
                        id: 'f2e40af00f69535454dc4bc530d1b2ce'
                    }
                    'outage-widget': {
                        table: 'sp_widget'
                        id: '63840eb00f69535454dc4bc530d1b2b5'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '6fd5f0d6a09a4ab786691e186b2f07fc'
                    }
                    'prepare-article-button': {
                        table: 'sys_ui_action'
                        id: '1bda42bc0f69535454dc4bc530d1b20f'
                    }
                    'prop-max-depth': {
                        table: 'sys_properties'
                        id: '3936abccd2b3406881d1dcae8fccd3fc'
                    }
                    'prop-max-systems': {
                        table: 'sys_properties'
                        id: '162edc7c8f0b4cf5a0afbf2f9570059f'
                    }
                    'prop-window-days': {
                        table: 'sys_properties'
                        id: 'aa3476e555a1411eae02da38b586cc44'
                    }
                    'read-affected-cis': {
                        table: 'sys_scope_privilege'
                        id: '8d0aa1a28f51492cab3edf1356e33ac6'
                    }
                    'read-article': {
                        table: 'sys_scope_privilege'
                        id: '212b82f80f69535454dc4bc530d1b29f'
                    }
                    'read-change': {
                        table: 'sys_scope_privilege'
                        id: '113f56999a9543c3b386d7c5086c530c'
                    }
                    'read-ci': {
                        table: 'sys_scope_privilege'
                        id: '34bf737e51434cc0bf717901fe87cec1'
                    }
                    'read-ci-relations': {
                        table: 'sys_scope_privilege'
                        id: '8a462d5b2a4b4f76a2c7e42adfd0ab5a'
                    }
                    'read-incident': {
                        table: 'sys_scope_privilege'
                        id: '14456b9cc6384123b96b3fc15e0ae7ac'
                    }
                    'read-problem': {
                        table: 'sys_scope_privilege'
                        id: '6daa80464a5349fa90375b0b14fbc793'
                    }
                    'src_server_alarm-api_js': {
                        table: 'sys_module'
                        id: '8714ee8ad99f4dffb05366a88f76d837'
                    }
                    'src_server_alarm-desk_js': {
                        table: 'sys_module'
                        id: 'b02b31c5673a4ee3acaeda3f4b0686a5'
                    }
                    'src_server_alarm-rules_js': {
                        table: 'sys_module'
                        id: '32f447f94c504397ac92d4db7da0f571'
                    }
                    'src_server_decision-actions_js': {
                        table: 'sys_module'
                        id: '9f3e2c46dab74d748986714591ba7e2e'
                    }
                    'src_server_decision-rules_js': {
                        table: 'sys_module'
                        id: '9e06516dfc654244b20b6a9bdef95a69'
                    }
                    src_server_detective_js: {
                        table: 'sys_module'
                        id: 'c5a1ab3c888149ff9dc14b9839d8feb1'
                    }
                    src_server_scoring_js: {
                        table: 'sys_module'
                        id: '0a05d95e700a4d018a2bfc7c171f9345'
                    }
                    'src_server_what-changed-action_js': {
                        table: 'sys_module'
                        id: 'd2d0e71d930344978f9241ba4101d73c'
                    }
                    'suspect-create': {
                        table: 'sys_security_acl'
                        id: '5cd72e51676c405f87fa1508dbedbcab'
                    }
                    'suspect-delete': {
                        table: 'sys_security_acl'
                        id: 'f3cb5a24f8264e4e890652e1d8fc57d3'
                    }
                    'suspect-read': {
                        table: 'sys_security_acl'
                        id: 'c530f81cc736429c9f1fa188f03c0ab7'
                    }
                    'suspect-write': {
                        table: 'sys_security_acl'
                        id: '8bb326ca839840eab75d426eb721d839'
                    }
                    'suspect-write-fields': {
                        table: 'sys_security_acl'
                        id: '92291ebbce114b919bdb8886e541ef3d'
                    }
                    'suspect-write-note': {
                        table: 'sys_security_acl'
                        id: '1ed6fd71ef124e1c85053473145b0672'
                    }
                    'what-changed-button': {
                        table: 'sys_ui_action'
                        id: '2804eddd465b44b9b74276d07dd0fc3f'
                    }
                    'write-incident': {
                        table: 'sys_scope_privilege'
                        id: '21a20132db6b467b80008ef67228529c'
                    }
                    'write-problem': {
                        table: 'sys_scope_privilege'
                        id: '534b925457a54c5ea89d515aacb6f907'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '02feab3e696f410f9cd6255d0a466ceb'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'system'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '04064e36c8d64e4d96f0baabbc3de872'
                        key: {
                            logical_table_name: 'x_2057823_whatchg_suspect'
                            col_name_string: 'incident,change'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '065624b5f3ef4e53845548113c299709'
                        key: {
                            name: 'x_2057823_whatchg.alarm_sender'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '09acba649a9a45e59132b469f2e3ff6c'
                        key: {
                            sys_ui_section: {
                                id: '701a6ecb78dc4af2986b90dd103f51a3'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    caption: 'Suspect change'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'path'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0a84c319b5b24a72b67f34d062fa94e3'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'timing'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '0bfd1262bc5f413aa374fe8c54d29c6a'
                        key: {
                            role: {
                                id: 'aec1fc50ac9b4e519ab9b40ba3137d20'
                                key: {
                                    name: 'x_2057823_whatchg.investigator'
                                }
                            }
                            contains: {
                                id: '4340edae8e9443d384dc7fbb2b57479a'
                                key: {
                                    name: 'itil'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0fe2560a5092463db4dfd7202ebde1cf'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'decision_note'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '10703a2babf448b4a8dbde8a5ed99acc'
                        key: {
                            sys_ui_section: {
                                id: '701a6ecb78dc4af2986b90dd103f51a3'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    caption: 'Suspect change'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1158a88d1cdf4fad962303d81ccdd182'
                        key: {
                            sys_security_acl: '00a62311e5904134aab2e6de1e5377a7'
                            sys_user_role: {
                                id: '177dd8f73c95493790c085fee4e77291'
                                key: {
                                    name: 'x_2057823_whatchg.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '117868d8bf5c4a5dad61ae20ad0ece7a'
                        key: {
                            list_id: {
                                id: '393c957df23845399ddc43188a920334'
                                key: {
                                    name: 'x_2057823_whatchg_alarm'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'system'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '136f0878d240482d94074330394f35b1'
                        key: {
                            list_id: {
                                id: '393c957df23845399ddc43188a920334'
                                key: {
                                    name: 'x_2057823_whatchg_alarm'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'severity'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '13ff6baae807445db51966abdea792c0'
                        key: {
                            list_id: {
                                id: '393c957df23845399ddc43188a920334'
                                key: {
                                    name: 'x_2057823_whatchg_alarm'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1576954904134b4ea2298063100e12ee'
                        key: {
                            sys_ui_section: {
                                id: '58858498f47047f8a1c8250074ab4174'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    caption: 'Decision'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'problem'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '177dd8f73c95493790c085fee4e77291'
                        key: {
                            name: 'x_2057823_whatchg.admin'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '1b72810c39b64fcdb7f1334deb081a45'
                        key: {
                            sys_ui_form: {
                                id: '7db0cf2f85b3475395ef36535703c8bc'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '701a6ecb78dc4af2986b90dd103f51a3'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    caption: 'Suspect change'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1c1a71bf96fa48459c61996b0d3276db'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'open_key'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1d24e5d86d39442bb7a9aaeebcaf0337'
                        key: {
                            sys_ui_section: {
                                id: '58858498f47047f8a1c8250074ab4174'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    caption: 'Decision'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'decision'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '24e66fa1471744c281627f7ebd5ea35b'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'incident'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '26aa24ed88f0403b8d082798f9876d92'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'decision'
                            value: 'open'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '280bca7a302b48a2b671d8234260c20a'
                        key: {
                            sys_security_acl: '150590220801439094e2313920a73a31'
                            sys_user_role: {
                                id: 'aec1fc50ac9b4e519ab9b40ba3137d20'
                                key: {
                                    name: 'x_2057823_whatchg.investigator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '2a53feea194841509bffc86f55e7fbc1'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'level'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2c824171f3f04bdca5e45598471404ce'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'open_key'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2ccbff6b47bf4a77b9ad461256bdf582'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'problem'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2db7f51acddb40a699a68c7e27b91216'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'message'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2e77b29b95784cc98f77dcafa6f90beb'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'change'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '326142b3696d419e8e53a747e98c9007'
                        key: {
                            sys_ui_action: 'f3633d9e9a5142508c584c2e1e433bcc'
                            sys_user_role: {
                                id: '5e3750a981ce4b18bab77298a9383417'
                                key: {
                                    name: 'x_2057823_whatchg.decider'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '3707aa9040be451fb27d5cb6dfcbfa97'
                        key: {
                            list_id: {
                                id: '393c957df23845399ddc43188a920334'
                                key: {
                                    name: 'x_2057823_whatchg_alarm'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'times'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '393c957df23845399ddc43188a920334'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '3a7bc91981e84aeda05cde2ac8e957c8'
                        key: {
                            sys_ui_action: '4e742e1765a041ae8ed03e2a8309d61f'
                            sys_user_role: {
                                id: '5e3750a981ce4b18bab77298a9383417'
                                key: {
                                    name: 'x_2057823_whatchg.decider'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3ca323c7faf94773a5bfd5cebcf354a2'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'change'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3f18b17c484e4dbdbd66c272e84b8029'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'decided_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '3f8724b6087b4a55a3c4b6fbdeb841ec'
                        key: {
                            sys_ui_action: '32016e58327646a9974424d382dff2aa'
                            sys_user_role: {
                                id: '5e3750a981ce4b18bab77298a9383417'
                                key: {
                                    name: 'x_2057823_whatchg.decider'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '40603fd540a44901a69b6f26d31e5456'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'state'
                            value: 'ringing'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4556266ae22245adb0420308587c67ad'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'problem'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '4577fa074c0e4e7bbf4702860cd5a13d'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '46437c0c77bd466ebe706083cdf04f69'
                        key: {
                            sys_ui_section: {
                                id: '701a6ecb78dc4af2986b90dd103f51a3'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    caption: 'Suspect change'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '48ebc8c5228149b0aff3b49230fc2151'
                        key: {
                            list_id: {
                                id: '393c957df23845399ddc43188a920334'
                                key: {
                                    name: 'x_2057823_whatchg_alarm'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'incident'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '4aad0ba885974efca9d980182221fb2c'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'decision'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '4ac1261484cd420097a5f6ff979a482e'
                        key: {
                            list_id: {
                                id: '55ecacc906be4580badeb2d735112e9f'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'change'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '4ace6088bb3d4143a4b80419e8017c04'
                        key: {
                            sys_ui_form: {
                                id: '7db0cf2f85b3475395ef36535703c8bc'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '58858498f47047f8a1c8250074ab4174'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    caption: 'Decision'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '4e370c503f34463d9ce12342cd3f197a'
                        key: {
                            list_id: {
                                id: '55ecacc906be4580badeb2d735112e9f'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'place'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4e4b2281324b4305b3b78f7a0bb89073'
                        key: {
                            sys_security_acl: 'f86ae1b71fb244fdaf49d326b1666ef8'
                            sys_user_role: {
                                id: '6e76a3ff7a72470781d11b5cb9d8dc94'
                                key: {
                                    name: 'nobody'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4f6a7d35e78a44b39bf89f1a9c5a2069'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'level'
                            value: 'medium'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '51c8fb81c558429fbb6ef394bf66e354'
                        key: {
                            list_id: {
                                id: '55ecacc906be4580badeb2d735112e9f'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'timing'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '52e2dcc41c284c70b6817803bb859324'
                        deleted: true
                        key: {
                            role: {
                                id: '177dd8f73c95493790c085fee4e77291'
                                key: {
                                    name: 'x_2057823_whatchg.admin'
                                }
                            }
                            contains: {
                                id: 'aec1fc50ac9b4e519ab9b40ba3137d20'
                                key: {
                                    name: 'x_2057823_whatchg.investigator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '533b1dd48f1c4e8b90a8906a3496e6f4'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '55ecacc906be4580badeb2d735112e9f'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '58858498f47047f8a1c8250074ab4174'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            caption: 'Decision'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '58d21ad467414dffb47fcea6a0b7c4aa'
                        key: {
                            sys_ui_section: {
                                id: '58858498f47047f8a1c8250074ab4174'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    caption: 'Decision'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'decided_at'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5bdbe65cd563461ea386b5b7339f97b2'
                        key: {
                            sys_ui_section: {
                                id: '701a6ecb78dc4af2986b90dd103f51a3'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    caption: 'Suspect change'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'reason'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '5e3750a981ce4b18bab77298a9383417'
                        key: {
                            name: 'x_2057823_whatchg.decider'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '646bd79c678f462d9b8663db30a00c90'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'incident'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '660fd63189e248a28d0aef84eacca41a'
                        key: {
                            sys_security_acl: '1ed6fd71ef124e1c85053473145b0672'
                            sys_user_role: {
                                id: '5e3750a981ce4b18bab77298a9383417'
                                key: {
                                    name: 'x_2057823_whatchg.decider'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6635b9cb2fdd40dfb4f3eb7ef02fcf43'
                        key: {
                            list_id: {
                                id: '393c957df23845399ddc43188a920334'
                                key: {
                                    name: 'x_2057823_whatchg_alarm'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'message'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6866b77453384a468310d36a6b3ee442'
                        key: {
                            sys_ui_section: {
                                id: '701a6ecb78dc4af2986b90dd103f51a3'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    caption: 'Suspect change'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'changed_ci'
                            position: '3'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '6ce5fb4c764f40688aa6edc2f9938058'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6d0f704eab034eb48c2cd62436ac256b'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'decided_at'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '701a6ecb78dc4af2986b90dd103f51a3'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            caption: 'Suspect change'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '71d4250d02824630bd9ccd7fb85754fe'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'severity'
                            value: 'minor'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '73136cf0f47e4b13a72532051df36702'
                        key: {
                            sys_ui_section: {
                                id: '58858498f47047f8a1c8250074ab4174'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    caption: 'Decision'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'decision_note'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '73550c53a4b24196b5fec166972a58ec'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'changed_ci'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '74668c830962411c8c34ef0e2196c7de'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'system'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '76841fe7c66a4f2b8c91b2749bf90249'
                        key: {
                            sys_security_acl: '351252a92e5c491b98bced24a924eb99'
                            sys_user_role: {
                                id: '065624b5f3ef4e53845548113c299709'
                                key: {
                                    name: 'x_2057823_whatchg.alarm_sender'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7695548e580f4b948885055a77ce42b7'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'source'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '79bec8599f9a46bdb1de318133ead7b1'
                        key: {
                            list_id: {
                                id: '393c957df23845399ddc43188a920334'
                                key: {
                                    name: 'x_2057823_whatchg_alarm'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'last_seen'
                        }
                    },
                    {
                        table: 'sp_page'
                        id: '79d486f00f69535454dc4bc530d1b281'
                        key: {
                            id: 'x_2057823_whatchg_outages'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '79e763f521e949c296bb81d8af0f1f2e'
                        key: {
                            list_id: {
                                id: '55ecacc906be4580badeb2d735112e9f'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'decision'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7d7aa3dd68ec498481e9c857d444db1a'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'level'
                            value: 'high'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '7db0cf2f85b3475395ef36535703c8bc'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7df862702f254b7c9fef8beef3266bdb'
                        key: {
                            sys_security_acl: '5cd72e51676c405f87fa1508dbedbcab'
                            sys_user_role: {
                                id: '6e76a3ff7a72470781d11b5cb9d8dc94'
                                key: {
                                    name: 'nobody'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8073debb5df14ffd9b1506747ddc99f8'
                        key: {
                            sys_ui_section: {
                                id: '701a6ecb78dc4af2986b90dd103f51a3'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    caption: 'Suspect change'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'incident'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '82dc9d6d660e437fa7a5a161edf4dc57'
                        key: {
                            list_id: {
                                id: '55ecacc906be4580badeb2d735112e9f'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'level'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '839cdec7d09d42ff94f11ea303255f9e'
                        deleted: true
                        key: {
                            list_id: {
                                id: '55ecacc906be4580badeb2d735112e9f'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'reason'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '84b5030b318a4649af88a970dec73df1'
                        key: {
                            sys_ui_action: '2804eddd465b44b9b74276d07dd0fc3f'
                            sys_user_role: {
                                id: 'aec1fc50ac9b4e519ab9b40ba3137d20'
                                key: {
                                    name: 'x_2057823_whatchg.investigator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '84d0826152a2468a9946f1ab5423e8c8'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'place'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '862a58dac23446f0887b4042ae49b248'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'reason'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '877a215b80664fe5845cc1c7d5a5c243'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'last_seen'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8838cbd6e89948e4a4e5cf3184786bae'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'path'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8843a70dfdb04642bf64022323683ca6'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'incident'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '8859a70ce7094a8bb10f9a518acf9c5e'
                        key: {
                            role: {
                                id: '5e3750a981ce4b18bab77298a9383417'
                                key: {
                                    name: 'x_2057823_whatchg.decider'
                                }
                            }
                            contains: {
                                id: 'aec1fc50ac9b4e519ab9b40ba3137d20'
                                key: {
                                    name: 'x_2057823_whatchg.investigator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '890acae0ca4541188e968c959191e33c'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'score'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '893aafaf452e445581370456a756aebb'
                        key: {
                            sys_ui_section: {
                                id: '58858498f47047f8a1c8250074ab4174'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    caption: 'Decision'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8bd128d49212488b99ba7c5a51e43537'
                        key: {
                            sys_ui_section: {
                                id: '58858498f47047f8a1c8250074ab4174'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    caption: 'Decision'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '8fbb5a889d9144eb9d706083f5f54a76'
                        key: {
                            list_id: {
                                id: '55ecacc906be4580badeb2d735112e9f'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'change.short_description'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '90b4551a75e645b3b43d2fd3270d7bdf'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '911dc2bd859f44f1bdef4a0150403287'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'path'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '93b5a21cc0974fb7a4c91c5ee90bfc1b'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'problem_title'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '940ca12661084d589af9bed397210263'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'place'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '96661577a24c4de4ac89465f193e96e2'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'decision'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '99e6fd68c104439aa0f4137d8052446a'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'decided_by'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9e89ec3d5922484bae787f34c16ef230'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a0d6e5f668d74d20b75d48d5e6ad8cb6'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'decision'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a259851ccf574983bcf8ceb7895445e8'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'first_seen'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a3e543f0e9e64d54a6b58b63b59e1298'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'decided_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'a5c09da6ac07464e8ec6f7c37f73d4a4'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a86924750d6c423ebc88b43aa81a4b95'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'severity'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a96737183a7746699dd5f769d634b4c5'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'distance'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'a98a49f57c454eb8a9028032da6a4ab2'
                        key: {
                            list_id: {
                                id: '55ecacc906be4580badeb2d735112e9f'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'score'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'aec1fc50ac9b4e519ab9b40ba3137d20'
                        key: {
                            name: 'x_2057823_whatchg.investigator'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b14813a430c0404bb9924c6aaf387873'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b27fc7fa2527469790a905146664c2ad'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'first_seen'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b4943f0516824122abcb0ee41d08c379'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'level'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b7de9f08b52f47ce85d8b3e645cc8cdc'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'decision'
                            value: 'dismissed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b9be8e23dfd04c8d917c0802fac5dfc2'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'timing'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ba8a5637cea74a8b8f2b66af5c02cf9a'
                        key: {
                            sys_security_acl: 'f3cb5a24f8264e4e890652e1d8fc57d3'
                            sys_user_role: {
                                id: '177dd8f73c95493790c085fee4e77291'
                                key: {
                                    name: 'x_2057823_whatchg.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'be991c795ba94d7190387443ea139c82'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'c0917d7db08e4fa0aa724acb6338a9ad'
                        key: {
                            list_id: {
                                id: '393c957df23845399ddc43188a920334'
                                key: {
                                    name: 'x_2057823_whatchg_alarm'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'source'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c551e5dcbd8649deb03ce3c907c73f40'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'times'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c58dc66a5c814ec4a2f12617a11e2612'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'decision'
                            value: 'cause'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: 'c6b59312ef9d49ff83b7a0d716563d72'
                        key: {
                            role: {
                                id: '177dd8f73c95493790c085fee4e77291'
                                key: {
                                    name: 'x_2057823_whatchg.admin'
                                }
                            }
                            contains: {
                                id: '5e3750a981ce4b18bab77298a9383417'
                                key: {
                                    name: 'x_2057823_whatchg.decider'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c7707f2b966d4e54814b1748fa4bdf48'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'source'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c85d5e8021914a7a84708c324e62a39c'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'level'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c8c1d545ce1d4504ba188143b17cb830'
                        key: {
                            sys_security_acl: 'c550f53618ed4d858f71689e6ee94638'
                            sys_user_role: {
                                id: '6e76a3ff7a72470781d11b5cb9d8dc94'
                                key: {
                                    name: 'nobody'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ca29335385594a498e210305739a92db'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'message'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cc071832b825468eb74c4a29afe2b098'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'ccfe8e6fcd424904812d7dbe7140eb8a'
                        key: {
                            logical_table_name: 'x_2057823_whatchg_alarm'
                            col_name_string: 'open_key'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'cef349231c774245911702678f8e8213'
                        deleted: false
                        key: {
                            list_id: {
                                id: '55ecacc906be4580badeb2d735112e9f'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'changed_ci'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'd0801ed09fbf4b3b92cee9f37c51de40'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'd0eb8d32cf9142ed890dabacecb72a59'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'severity'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd45ed5771f6c48b9986ac80d14918e51'
                        key: {
                            sys_security_acl: '8bb326ca839840eab75d426eb721d839'
                            sys_user_role: {
                                id: '5e3750a981ce4b18bab77298a9383417'
                                key: {
                                    name: 'x_2057823_whatchg.decider'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd49f409079e4440fb53e7781f58aa0b1'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'incident'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd702344557a642b996351e4256e61498'
                        key: {
                            sys_ui_section: {
                                id: '701a6ecb78dc4af2986b90dd103f51a3'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    caption: 'Suspect change'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'distance'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd810d1d165274cffbee1ed350e160990'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'level'
                            value: 'low'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dc712ce606834938a43b1265373811c5'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'decision_note'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dcb048ef19374e54b3572dc1ec144e47'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'problem_title'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dd6a274058b9499a8b9695f7337e1784'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'de75bb886a53449db547cc11a0a23077'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'state'
                            value: 'cleared'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'df9fca06ce6249a2a59415cc16df9e20'
                        key: {
                            sys_ui_section: {
                                id: '701a6ecb78dc4af2986b90dd103f51a3'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    caption: 'Suspect change'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'score'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e133bc9ccd424ec887713cf747f7c330'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'distance'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e456f6bb284f4fc6b245635d46668200'
                        key: {
                            sys_ui_section: {
                                id: '701a6ecb78dc4af2986b90dd103f51a3'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    caption: 'Suspect change'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'change'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: 'e6fa46bc0f69535454dc4bc530d1b21f'
                        key: {
                            sys_ui_action: '1bda42bc0f69535454dc4bc530d1b20f'
                            sys_user_role: {
                                id: 'aec1fc50ac9b4e519ab9b40ba3137d20'
                                key: {
                                    name: 'x_2057823_whatchg.investigator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e97bffe6b4d84ca2985bbf4e3dee21e7'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'changed_ci'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e9b6385150a64c228c435c3b0e4ffff2'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'last_seen'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e9e0e9c191e2447c8e194ec05d52eeaa'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'severity'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ea765bf5b06c4e3099290ca892cf7ab8'
                        key: {
                            sys_security_acl: 'c530f81cc736429c9f1fa188f03c0ab7'
                            sys_user_role: {
                                id: 'aec1fc50ac9b4e519ab9b40ba3137d20'
                                key: {
                                    name: 'x_2057823_whatchg.investigator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'eff159f760ec47aea5633f99b857ebd5'
                        key: {
                            sys_ui_section: {
                                id: '58858498f47047f8a1c8250074ab4174'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    caption: 'Decision'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'decided_by'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f5770d260f7448e494277ebcb7839ff4'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'severity'
                            value: 'critical'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'f68ef2a5d12b4feba15a34a500d62704'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f6f904643133457db2485bcd62a3feab'
                        key: {
                            name: 'x_2057823_whatchg_suspect'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f7de2e31c93444bbac4ff98116bc890a'
                        key: {
                            sys_ui_section: {
                                id: '701a6ecb78dc4af2986b90dd103f51a3'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    caption: 'Suspect change'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f829346a04364714bcdc6e4c3c17511b'
                        key: {
                            sys_ui_section: {
                                id: '58858498f47047f8a1c8250074ab4174'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    caption: 'Decision'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f82f5fdcab9049e7844d35acd9276d2e'
                        key: {
                            sys_security_acl: '92291ebbce114b919bdb8886e541ef3d'
                            sys_user_role: {
                                id: '6e76a3ff7a72470781d11b5cb9d8dc94'
                                key: {
                                    name: 'nobody'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f84411861f2e4556b0ed45dd5433e730'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'severity'
                            value: 'major'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'feb44cb949b44d8dbfc12530b892819a'
                        key: {
                            name: 'x_2057823_whatchg_alarm'
                            element: 'times'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ff10d4db15cc4e4ba77829bc281f7a10'
                        key: {
                            sys_ui_section: {
                                id: '701a6ecb78dc4af2986b90dd103f51a3'
                                key: {
                                    name: 'x_2057823_whatchg_suspect'
                                    caption: 'Suspect change'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'level'
                            position: '6'
                        }
                    },
                ]
            }
        }
    }
}
