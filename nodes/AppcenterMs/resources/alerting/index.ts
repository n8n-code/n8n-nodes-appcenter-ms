import type { INodeProperties } from 'n8n-workflow';

export const alertingDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Alerting"
					]
				}
			},
			"options": [
				{
					"name": "Bugtracker Get Settings",
					"value": "Bugtracker Get Settings",
					"action": "Bugtracker Get Settings",
					"description": "Get bug tracker settings for a particular app",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/bugtracker"
						}
					}
				},
				{
					"name": "Bug Tracker Get Repo Issue From Crash",
					"value": "Bug Tracker Get Repo Issue From Crash",
					"action": "Bug Tracker Get Repo Issue From Crash",
					"description": "Get project issue related to a crash group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/bugtracker/crashGroup/{{$parameter[\"crash_group_id\"]}}"
						}
					}
				},
				{
					"name": "Notifications Get App Email Settings",
					"value": "Notifications Get App Email Settings",
					"action": "Notifications Get App Email Settings",
					"description": "Get Email notification settings of user for a particular app",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/notifications/emailSettings"
						}
					}
				},
				{
					"name": "Webhooks List",
					"value": "Webhooks List",
					"action": "Webhooks List",
					"description": "Get web hooks configured for a particular app",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/webhooks"
						}
					}
				},
				{
					"name": "Notifications Get User Email Settings",
					"value": "Notifications Get User Email Settings",
					"action": "Notifications Get User Email Settings",
					"description": "Get Default email notification settings for the user",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/user/notifications/emailSettings"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/bugtracker",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerting"
					],
					"operation": [
						"Bugtracker Get Settings"
					]
				}
			}
		},
		{
			"displayName": "Owner Name",
			"name": "owner_name",
			"required": true,
			"description": "The name of the owner",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerting"
					],
					"operation": [
						"Bugtracker Get Settings"
					]
				}
			}
		},
		{
			"displayName": "App Name",
			"name": "app_name",
			"required": true,
			"description": "The name of the application",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerting"
					],
					"operation": [
						"Bugtracker Get Settings"
					]
				}
			}
		},
		{
			"displayName": "X API Token (Header)",
			"name": "security_apitoken",
			"type": "string",
			"default": "",
			"description": "API key for APIToken (header: X-API-Token)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerting"
					],
					"operation": [
						"Bugtracker Get Settings"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/bugtracker/crashGroup/{crash_group_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerting"
					],
					"operation": [
						"Bug Tracker Get Repo Issue From Crash"
					]
				}
			}
		},
		{
			"displayName": "Crash Group ID",
			"name": "crash_group_id",
			"required": true,
			"description": "CrashGroup Id",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerting"
					],
					"operation": [
						"Bug Tracker Get Repo Issue From Crash"
					]
				}
			}
		},
		{
			"displayName": "Owner Name",
			"name": "owner_name",
			"required": true,
			"description": "The name of the owner",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerting"
					],
					"operation": [
						"Bug Tracker Get Repo Issue From Crash"
					]
				}
			}
		},
		{
			"displayName": "App Name",
			"name": "app_name",
			"required": true,
			"description": "The name of the application",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerting"
					],
					"operation": [
						"Bug Tracker Get Repo Issue From Crash"
					]
				}
			}
		},
		{
			"displayName": "X API Token (Header)",
			"name": "security_apitoken",
			"type": "string",
			"default": "",
			"description": "API key for APIToken (header: X-API-Token)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerting"
					],
					"operation": [
						"Bug Tracker Get Repo Issue From Crash"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/notifications/emailSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerting"
					],
					"operation": [
						"Notifications Get App Email Settings"
					]
				}
			}
		},
		{
			"displayName": "Owner Name",
			"name": "owner_name",
			"required": true,
			"description": "The name of the owner",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerting"
					],
					"operation": [
						"Notifications Get App Email Settings"
					]
				}
			}
		},
		{
			"displayName": "App Name",
			"name": "app_name",
			"required": true,
			"description": "The name of the application",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerting"
					],
					"operation": [
						"Notifications Get App Email Settings"
					]
				}
			}
		},
		{
			"displayName": "X API Token (Header)",
			"name": "security_apitoken",
			"type": "string",
			"default": "",
			"description": "API key for APIToken (header: X-API-Token)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerting"
					],
					"operation": [
						"Notifications Get App Email Settings"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/webhooks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerting"
					],
					"operation": [
						"Webhooks List"
					]
				}
			}
		},
		{
			"displayName": "Owner Name",
			"name": "owner_name",
			"required": true,
			"description": "The name of the owner",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerting"
					],
					"operation": [
						"Webhooks List"
					]
				}
			}
		},
		{
			"displayName": "App Name",
			"name": "app_name",
			"required": true,
			"description": "The name of the application",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerting"
					],
					"operation": [
						"Webhooks List"
					]
				}
			}
		},
		{
			"displayName": "X API Token (Header)",
			"name": "security_apitoken",
			"type": "string",
			"default": "",
			"description": "API key for APIToken (header: X-API-Token)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerting"
					],
					"operation": [
						"Webhooks List"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/user/notifications/emailSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alerting"
					],
					"operation": [
						"Notifications Get User Email Settings"
					]
				}
			}
		},
		{
			"displayName": "X API Token (Header)",
			"name": "security_apitoken",
			"type": "string",
			"default": "",
			"description": "API key for APIToken (header: X-API-Token)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-Token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alerting"
					],
					"operation": [
						"Notifications Get User Email Settings"
					]
				}
			}
		},
];
