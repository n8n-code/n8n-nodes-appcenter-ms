import type { INodeProperties } from 'n8n-workflow';

export const gdprDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Gdpr"
					]
				}
			},
			"options": [
				{
					"name": "Data Subject Right Delete Request",
					"value": "Data Subject Right Delete Request",
					"action": "Data Subject Right Delete Request",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/user/dsr/delete"
						}
					}
				},
				{
					"name": "Data Subject Right Delete Status Request",
					"value": "Data Subject Right Delete Status Request",
					"action": "Data Subject Right Delete Status Request",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/user/dsr/delete/{{$parameter[\"token\"]}}"
						}
					}
				},
				{
					"name": "Data Subject Right Cancel Delete Request",
					"value": "Data Subject Right Cancel Delete Request",
					"action": "Data Subject Right Cancel Delete Request",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/user/dsr/delete/{{$parameter[\"token\"]}}/cancel"
						}
					}
				},
				{
					"name": "Data Subject Right Export Request",
					"value": "Data Subject Right Export Request",
					"action": "Data Subject Right Export Request",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/user/dsr/export"
						}
					}
				},
				{
					"name": "Data Subject Right Export Status Request",
					"value": "Data Subject Right Export Status Request",
					"action": "Data Subject Right Export Status Request",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/user/dsr/export/{{$parameter[\"token\"]}}"
						}
					}
				},
				{
					"name": "Data Subject Right Cancel Export Request",
					"value": "Data Subject Right Cancel Export Request",
					"action": "Data Subject Right Cancel Export Request",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/user/dsr/export/{{$parameter[\"token\"]}}/cancel"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v0.1/user/dsr/delete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Gdpr"
					],
					"operation": [
						"Data Subject Right Delete Request"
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
						"Gdpr"
					],
					"operation": [
						"Data Subject Right Delete Request"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/user/dsr/delete/{token}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Gdpr"
					],
					"operation": [
						"Data Subject Right Delete Status Request"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "token",
			"required": true,
			"description": "Unique request ID (GUID)",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Gdpr"
					],
					"operation": [
						"Data Subject Right Delete Status Request"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"required": true,
			"description": "Email used for delete with x-authz-bypass headers",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "email",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Gdpr"
					],
					"operation": [
						"Data Subject Right Delete Status Request"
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
						"Gdpr"
					],
					"operation": [
						"Data Subject Right Delete Status Request"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/user/dsr/delete/{token}/cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Gdpr"
					],
					"operation": [
						"Data Subject Right Cancel Delete Request"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "token",
			"required": true,
			"description": "Unique request ID (GUID)",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Gdpr"
					],
					"operation": [
						"Data Subject Right Cancel Delete Request"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "",
			"description": "Email used for cancel delete with x-authz-bypass headers",
			"routing": {
				"send": {
					"property": "email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Gdpr"
					],
					"operation": [
						"Data Subject Right Cancel Delete Request"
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
						"Gdpr"
					],
					"operation": [
						"Data Subject Right Cancel Delete Request"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/user/dsr/export",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Gdpr"
					],
					"operation": [
						"Data Subject Right Export Request"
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
						"Gdpr"
					],
					"operation": [
						"Data Subject Right Export Request"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/user/dsr/export/{token}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Gdpr"
					],
					"operation": [
						"Data Subject Right Export Status Request"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "token",
			"required": true,
			"description": "Unique request ID (GUID)",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Gdpr"
					],
					"operation": [
						"Data Subject Right Export Status Request"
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
						"Gdpr"
					],
					"operation": [
						"Data Subject Right Export Status Request"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/user/dsr/export/{token}/cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Gdpr"
					],
					"operation": [
						"Data Subject Right Cancel Export Request"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "token",
			"required": true,
			"description": "Unique request ID (GUID)",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Gdpr"
					],
					"operation": [
						"Data Subject Right Cancel Export Request"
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
						"Gdpr"
					],
					"operation": [
						"Data Subject Right Cancel Export Request"
					]
				}
			}
		},
];
