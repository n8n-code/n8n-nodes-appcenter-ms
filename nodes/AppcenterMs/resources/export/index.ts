import type { INodeProperties } from 'n8n-workflow';

export const exportDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Export"
					]
				}
			},
			"options": [
				{
					"name": "Export Configurations List",
					"value": "Export Configurations List",
					"action": "Export Configurations List",
					"description": "List export configurations.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/export_configurations"
						}
					}
				},
				{
					"name": "Export Configurations Create",
					"value": "Export Configurations Create",
					"action": "Export Configurations Create",
					"description": "Create new export configuration",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/export_configurations"
						}
					}
				},
				{
					"name": "Export Configurations Delete",
					"value": "Export Configurations Delete",
					"action": "Export Configurations Delete",
					"description": "Delete export configuration.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/export_configurations/{{$parameter[\"export_configuration_id\"]}}"
						}
					}
				},
				{
					"name": "Export Configurations Get",
					"value": "Export Configurations Get",
					"action": "Export Configurations Get",
					"description": "Get export configuration.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/export_configurations/{{$parameter[\"export_configuration_id\"]}}"
						}
					}
				},
				{
					"name": "Export Configurations Partial Update",
					"value": "Export Configurations Partial Update",
					"action": "Export Configurations Partial Update",
					"description": "Partially update export configuration.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/export_configurations/{{$parameter[\"export_configuration_id\"]}}"
						}
					}
				},
				{
					"name": "Export Configurations Disable",
					"value": "Export Configurations Disable",
					"action": "Export Configurations Disable",
					"description": "Disable export configuration.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/export_configurations/{{$parameter[\"export_configuration_id\"]}}/disable"
						}
					}
				},
				{
					"name": "Export Configurations Enable",
					"value": "Export Configurations Enable",
					"action": "Export Configurations Enable",
					"description": "Enable export configuration.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/export_configurations/{{$parameter[\"export_configuration_id\"]}}/enable"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/export_configurations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Export"
					],
					"operation": [
						"Export Configurations List"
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
						"Export"
					],
					"operation": [
						"Export Configurations List"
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
						"Export"
					],
					"operation": [
						"Export Configurations List"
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
						"Export"
					],
					"operation": [
						"Export Configurations List"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/export_configurations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Export"
					],
					"operation": [
						"Export Configurations Create"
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
						"Export"
					],
					"operation": [
						"Export Configurations Create"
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
						"Export"
					],
					"operation": [
						"Export Configurations Create"
					]
				}
			}
		},
		{
			"displayName": "Backfill",
			"name": "backfill",
			"type": "boolean",
			"default": true,
			"description": "Field to determine if backfilling should occur. The default value is true. If set to false export starts from date and time of config creation.",
			"routing": {
				"send": {
					"property": "backfill",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Export"
					],
					"operation": [
						"Export Configurations Create"
					]
				}
			}
		},
		{
			"displayName": "Export Entities",
			"name": "export_entities",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "export_entities",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Export"
					],
					"operation": [
						"Export Configurations Create"
					]
				}
			}
		},
		{
			"displayName": "Resource Group",
			"name": "resource_group",
			"type": "string",
			"default": "",
			"description": "The resource group name on azure",
			"routing": {
				"send": {
					"property": "resource_group",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Export"
					],
					"operation": [
						"Export Configurations Create"
					]
				}
			}
		},
		{
			"displayName": "Resource Name",
			"name": "resource_name",
			"type": "string",
			"default": "",
			"description": "The resource name on azure",
			"routing": {
				"send": {
					"property": "resource_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Export"
					],
					"operation": [
						"Export Configurations Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "blob_storage_connection_string",
			"description": "Type of export configuration",
			"options": [
				{
					"name": "Blob Storage Connection String",
					"value": "blob_storage_connection_string"
				},
				{
					"name": "Application Insights Instrumentation Key",
					"value": "application_insights_instrumentation_key"
				},
				{
					"name": "Blob Storage Linked Subscription",
					"value": "blob_storage_linked_subscription"
				},
				{
					"name": "Application Insights Linked Subscription",
					"value": "application_insights_linked_subscription"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Export"
					],
					"operation": [
						"Export Configurations Create"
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
						"Export"
					],
					"operation": [
						"Export Configurations Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/export_configurations/{export_configuration_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Export"
					],
					"operation": [
						"Export Configurations Delete"
					]
				}
			}
		},
		{
			"displayName": "Export Configuration ID",
			"name": "export_configuration_id",
			"required": true,
			"description": "The id of the export configuration.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Export"
					],
					"operation": [
						"Export Configurations Delete"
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
						"Export"
					],
					"operation": [
						"Export Configurations Delete"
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
						"Export"
					],
					"operation": [
						"Export Configurations Delete"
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
						"Export"
					],
					"operation": [
						"Export Configurations Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/export_configurations/{export_configuration_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Export"
					],
					"operation": [
						"Export Configurations Get"
					]
				}
			}
		},
		{
			"displayName": "Export Configuration ID",
			"name": "export_configuration_id",
			"required": true,
			"description": "The id of the export configuration.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Export"
					],
					"operation": [
						"Export Configurations Get"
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
						"Export"
					],
					"operation": [
						"Export Configurations Get"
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
						"Export"
					],
					"operation": [
						"Export Configurations Get"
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
						"Export"
					],
					"operation": [
						"Export Configurations Get"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v0.1/apps/{owner_name}/{app_name}/export_configurations/{export_configuration_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Export"
					],
					"operation": [
						"Export Configurations Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Export Configuration ID",
			"name": "export_configuration_id",
			"required": true,
			"description": "The id of the export configuration.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Export"
					],
					"operation": [
						"Export Configurations Partial Update"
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
						"Export"
					],
					"operation": [
						"Export Configurations Partial Update"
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
						"Export"
					],
					"operation": [
						"Export Configurations Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Backfill",
			"name": "backfill",
			"type": "boolean",
			"default": true,
			"description": "Field to determine if backfilling should occur. The default value is true. If set to false export starts from date and time of config creation.",
			"routing": {
				"send": {
					"property": "backfill",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Export"
					],
					"operation": [
						"Export Configurations Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Export Entities",
			"name": "export_entities",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "export_entities",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Export"
					],
					"operation": [
						"Export Configurations Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Resource Group",
			"name": "resource_group",
			"type": "string",
			"default": "",
			"description": "The resource group name on azure",
			"routing": {
				"send": {
					"property": "resource_group",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Export"
					],
					"operation": [
						"Export Configurations Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Resource Name",
			"name": "resource_name",
			"type": "string",
			"default": "",
			"description": "The resource name on azure",
			"routing": {
				"send": {
					"property": "resource_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Export"
					],
					"operation": [
						"Export Configurations Partial Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "blob_storage_connection_string",
			"description": "Type of export configuration",
			"options": [
				{
					"name": "Blob Storage Connection String",
					"value": "blob_storage_connection_string"
				},
				{
					"name": "Application Insights Instrumentation Key",
					"value": "application_insights_instrumentation_key"
				},
				{
					"name": "Blob Storage Linked Subscription",
					"value": "blob_storage_linked_subscription"
				},
				{
					"name": "Application Insights Linked Subscription",
					"value": "application_insights_linked_subscription"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Export"
					],
					"operation": [
						"Export Configurations Partial Update"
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
						"Export"
					],
					"operation": [
						"Export Configurations Partial Update"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/export_configurations/{export_configuration_id}/disable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Export"
					],
					"operation": [
						"Export Configurations Disable"
					]
				}
			}
		},
		{
			"displayName": "Export Configuration ID",
			"name": "export_configuration_id",
			"required": true,
			"description": "The id of the export configuration.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Export"
					],
					"operation": [
						"Export Configurations Disable"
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
						"Export"
					],
					"operation": [
						"Export Configurations Disable"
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
						"Export"
					],
					"operation": [
						"Export Configurations Disable"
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
						"Export"
					],
					"operation": [
						"Export Configurations Disable"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/export_configurations/{export_configuration_id}/enable",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Export"
					],
					"operation": [
						"Export Configurations Enable"
					]
				}
			}
		},
		{
			"displayName": "Export Configuration ID",
			"name": "export_configuration_id",
			"required": true,
			"description": "The id of the export configuration.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Export"
					],
					"operation": [
						"Export Configurations Enable"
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
						"Export"
					],
					"operation": [
						"Export Configurations Enable"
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
						"Export"
					],
					"operation": [
						"Export Configurations Enable"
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
						"Export"
					],
					"operation": [
						"Export Configurations Enable"
					]
				}
			}
		},
];
