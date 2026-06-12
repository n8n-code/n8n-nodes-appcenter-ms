import type { INodeProperties } from 'n8n-workflow';

export const billingDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					]
				}
			},
			"options": [
				{
					"name": "Billing Aggregated Information Get By App",
					"value": "Billing Aggregated Information Get By App",
					"action": "Billing Aggregated Information Get By App",
					"description": "Aggregated Billing Information for owner of a given app.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/billing/aggregated"
						}
					}
				},
				{
					"name": "Billing Aggregated Information Get All",
					"value": "Billing Aggregated Information Get All",
					"action": "Billing Aggregated Information Get All",
					"description": "Aggregated Billing Information for the requesting user and the organizations in which the user is an admin.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/billing/allAccountsAggregated"
						}
					}
				},
				{
					"name": "Billing Aggregated Information Get For Org",
					"value": "Billing Aggregated Information Get For Org",
					"action": "Billing Aggregated Information Get For Org",
					"description": "Aggregated Billing Information for a given Organization.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/orgs/{{$parameter[\"orgName\"]}}/billing/aggregated"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/billing/aggregated",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Billing Aggregated Information Get By App"
					]
				}
			}
		},
		{
			"displayName": "Service",
			"name": "service",
			"description": "Type of service that should be included in the Billing Information",
			"default": "Test",
			"type": "options",
			"options": [
				{
					"name": "Test",
					"value": "Test"
				},
				{
					"name": "Build",
					"value": "Build"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "service",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Billing Aggregated Information Get By App"
					]
				}
			}
		},
		{
			"displayName": "Period",
			"name": "period",
			"description": "Type of period that should be included in the Billing Information",
			"default": "Previous",
			"type": "options",
			"options": [
				{
					"name": "Previous",
					"value": "Previous"
				},
				{
					"name": "Current",
					"value": "Current"
				},
				{
					"name": "Next",
					"value": "Next"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "period",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Billing Aggregated Information Get By App"
					]
				}
			}
		},
		{
			"displayName": "Show Original Plans",
			"name": "showOriginalPlans",
			"description": "Controls whether the API should show the original plan when Azure Subscription is not enabled",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "showOriginalPlans",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Billing Aggregated Information Get By App"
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
						"Billing"
					],
					"operation": [
						"Billing Aggregated Information Get By App"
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
						"Billing"
					],
					"operation": [
						"Billing Aggregated Information Get By App"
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
						"Billing"
					],
					"operation": [
						"Billing Aggregated Information Get By App"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/billing/allAccountsAggregated",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Billing Aggregated Information Get All"
					]
				}
			}
		},
		{
			"displayName": "Service",
			"name": "service",
			"description": "Type of service that should be included in the Billing Information",
			"default": "Test",
			"type": "options",
			"options": [
				{
					"name": "Test",
					"value": "Test"
				},
				{
					"name": "Build",
					"value": "Build"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "service",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Billing Aggregated Information Get All"
					]
				}
			}
		},
		{
			"displayName": "Period",
			"name": "period",
			"description": "Type of period that should be included in the Billing Information",
			"default": "Previous",
			"type": "options",
			"options": [
				{
					"name": "Previous",
					"value": "Previous"
				},
				{
					"name": "Current",
					"value": "Current"
				},
				{
					"name": "Next",
					"value": "Next"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "period",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Billing Aggregated Information Get All"
					]
				}
			}
		},
		{
			"displayName": "Show Original Plans",
			"name": "showOriginalPlans",
			"description": "Controls whether the API should show the original plan when Azure Subscription is not enabled",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "showOriginalPlans",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Billing Aggregated Information Get All"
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
						"Billing"
					],
					"operation": [
						"Billing Aggregated Information Get All"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/orgs/{orgName}/billing/aggregated",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Billing Aggregated Information Get For Org"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "orgName",
			"required": true,
			"description": "The name of the Organization",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Billing Aggregated Information Get For Org"
					]
				}
			}
		},
		{
			"displayName": "Service",
			"name": "service",
			"description": "Type of service that should be included in the Billing Information",
			"default": "Test",
			"type": "options",
			"options": [
				{
					"name": "Test",
					"value": "Test"
				},
				{
					"name": "Build",
					"value": "Build"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "service",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Billing Aggregated Information Get For Org"
					]
				}
			}
		},
		{
			"displayName": "Period",
			"name": "period",
			"description": "Type of period that should be included in the Billing Information",
			"default": "Previous",
			"type": "options",
			"options": [
				{
					"name": "Previous",
					"value": "Previous"
				},
				{
					"name": "Current",
					"value": "Current"
				},
				{
					"name": "Next",
					"value": "Next"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "period",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Billing Aggregated Information Get For Org"
					]
				}
			}
		},
		{
			"displayName": "Show Original Plans",
			"name": "showOriginalPlans",
			"description": "Controls whether the API should show the original plan when Azure Subscription is not enabled",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "showOriginalPlans",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Billing Aggregated Information Get For Org"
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
						"Billing"
					],
					"operation": [
						"Billing Aggregated Information Get For Org"
					]
				}
			}
		},
];
