import type { INodeProperties } from 'n8n-workflow';

export const crashDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					]
				}
			},
			"options": [
				{
					"name": "Missing Symbol Groups List",
					"value": "Missing Symbol Groups List",
					"action": "Gets top N (ordered by crash count) of crash groups by missing symbol",
					"description": "Gets top N (ordered by crash count) of crash groups by missing symbol",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/diagnostics/symbol_groups"
						}
					}
				},
				{
					"name": "Missing Symbol Groups Get",
					"value": "Missing Symbol Groups Get",
					"action": "Gets missing symbol crash group by its id",
					"description": "Gets missing symbol crash group by its id",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/diagnostics/symbol_groups/{{$parameter[\"symbol_group_id\"]}}"
						}
					}
				},
				{
					"name": "Missing Symbol Groups Info",
					"value": "Missing Symbol Groups Info",
					"action": "Gets application level statistics for all missing symbol groups",
					"description": "Gets application level statistics for all missing symbol groups",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/diagnostics/symbol_groups_info"
						}
					}
				},
				{
					"name": "Symbol Uploads List",
					"value": "Symbol Uploads List",
					"action": "Symbol Uploads List",
					"description": "Gets a list of all uploads for the specified application",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/symbol_uploads"
						}
					}
				},
				{
					"name": "Symbol Uploads Create",
					"value": "Symbol Uploads Create",
					"action": "Symbol Uploads Create",
					"description": "Begins the symbol upload process for a new set of symbols for the specified application",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/symbol_uploads"
						}
					}
				},
				{
					"name": "Symbol Uploads Delete",
					"value": "Symbol Uploads Delete",
					"action": "Symbol Uploads Delete",
					"description": "Deletes a symbol upload by id for the specified application",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/symbol_uploads/{{$parameter[\"symbol_upload_id\"]}}"
						}
					}
				},
				{
					"name": "Symbol Uploads Get",
					"value": "Symbol Uploads Get",
					"action": "Symbol Uploads Get",
					"description": "Gets a symbol upload by id for the specified application",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/symbol_uploads/{{$parameter[\"symbol_upload_id\"]}}"
						}
					}
				},
				{
					"name": "Symbol Uploads Complete",
					"value": "Symbol Uploads Complete",
					"action": "Symbol Uploads Complete",
					"description": "Commits or aborts the symbol upload process for a new set of symbols for the specified application",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/symbol_uploads/{{$parameter[\"symbol_upload_id\"]}}"
						}
					}
				},
				{
					"name": "Symbol Uploads Get Location",
					"value": "Symbol Uploads Get Location",
					"action": "Symbol Uploads Get Location",
					"description": "Gets the URL to download the symbol upload",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/symbol_uploads/{{$parameter[\"symbol_upload_id\"]}}/location"
						}
					}
				},
				{
					"name": "Symbols List",
					"value": "Symbols List",
					"action": "Symbols List",
					"description": "Returns the list of all symbols for the provided application",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/symbols"
						}
					}
				},
				{
					"name": "Symbols Get",
					"value": "Symbols Get",
					"action": "Symbols Get",
					"description": "Returns a particular symbol by id (uuid) for the provided application",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/symbols/{{$parameter[\"symbol_id\"]}}"
						}
					}
				},
				{
					"name": "Symbols Ignore",
					"value": "Symbols Ignore",
					"action": "Symbols Ignore",
					"description": "Marks a symbol by id (uuid) as ignored",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/symbols/{{$parameter[\"symbol_id\"]}}/ignore"
						}
					}
				},
				{
					"name": "Symbols Get Location",
					"value": "Symbols Get Location",
					"action": "Symbols Get Location",
					"description": "Gets the URL to download the symbol",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/symbols/{{$parameter[\"symbol_id\"]}}/location"
						}
					}
				},
				{
					"name": "Symbols Get Status",
					"value": "Symbols Get Status",
					"action": "Symbols Get Status",
					"description": "Returns a particular symbol by id (uuid) for the provided application",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/symbols/{{$parameter[\"symbol_id\"]}}/status"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/diagnostics/symbol_groups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Missing Symbol Groups List"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "top",
			"required": true,
			"description": "top N elements",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Missing Symbol Groups List"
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
						"Crash"
					],
					"operation": [
						"Missing Symbol Groups List"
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
						"Crash"
					],
					"operation": [
						"Missing Symbol Groups List"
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
						"Crash"
					],
					"operation": [
						"Missing Symbol Groups List"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/diagnostics/symbol_groups/{symbol_group_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Missing Symbol Groups Get"
					]
				}
			}
		},
		{
			"displayName": "Symbol Group ID",
			"name": "symbol_group_id",
			"required": true,
			"description": "missing symbol crash group id",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Missing Symbol Groups Get"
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
						"Crash"
					],
					"operation": [
						"Missing Symbol Groups Get"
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
						"Crash"
					],
					"operation": [
						"Missing Symbol Groups Get"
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
						"Crash"
					],
					"operation": [
						"Missing Symbol Groups Get"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/diagnostics/symbol_groups_info",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Missing Symbol Groups Info"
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
						"Crash"
					],
					"operation": [
						"Missing Symbol Groups Info"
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
						"Crash"
					],
					"operation": [
						"Missing Symbol Groups Info"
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
						"Crash"
					],
					"operation": [
						"Missing Symbol Groups Info"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/symbol_uploads",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbol Uploads List"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "top",
			"description": "The maximum number of results to return.",
			"default": 30,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbol Uploads List"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "Filter results by the current status of a symbol upload: * all: all states in the symbol upload process. Includes created, aborted, committed, processing, indexed and failed states * uploaded: all states after package is uploaded. Includes committed, processing, indexed and failed states * processed: symbol upload processing is completed. Includes indexed and failed states.\n",
			"default": "all",
			"type": "options",
			"options": [
				{
					"name": "All",
					"value": "all"
				},
				{
					"name": "Uploaded",
					"value": "uploaded"
				},
				{
					"name": "Processed",
					"value": "processed"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbol Uploads List"
					]
				}
			}
		},
		{
			"displayName": "Symbol Type",
			"name": "symbol_type",
			"description": "The type of symbols",
			"default": "AndroidProguard",
			"type": "options",
			"options": [
				{
					"name": "Android Proguard",
					"value": "AndroidProguard"
				},
				{
					"name": "Apple",
					"value": "Apple"
				},
				{
					"name": "Breakpad",
					"value": "Breakpad"
				},
				{
					"name": "Java Script",
					"value": "JavaScript"
				},
				{
					"name": "UWP",
					"value": "UWP"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "symbol_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbol Uploads List"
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
						"Crash"
					],
					"operation": [
						"Symbol Uploads List"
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
						"Crash"
					],
					"operation": [
						"Symbol Uploads List"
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
						"Crash"
					],
					"operation": [
						"Symbol Uploads List"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/symbol_uploads",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbol Uploads Create"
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
						"Crash"
					],
					"operation": [
						"Symbol Uploads Create"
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
						"Crash"
					],
					"operation": [
						"Symbol Uploads Create"
					]
				}
			}
		},
		{
			"displayName": "Build",
			"name": "build",
			"type": "string",
			"default": "",
			"description": "The build number. Optional for Apple. Required for Android.",
			"routing": {
				"send": {
					"property": "build",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbol Uploads Create"
					]
				}
			}
		},
		{
			"displayName": "Client Callback",
			"name": "client_callback",
			"type": "string",
			"default": "",
			"description": "The callback URL that the client can optionally provide to get status updates for the current symbol upload",
			"routing": {
				"send": {
					"property": "client_callback",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbol Uploads Create"
					]
				}
			}
		},
		{
			"displayName": "File Name",
			"name": "file_name",
			"type": "string",
			"default": "",
			"description": "The file name for the symbol upload",
			"routing": {
				"send": {
					"property": "file_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbol Uploads Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Symbol Type",
			"name": "symbol_type",
			"type": "options",
			"default": "Apple",
			"description": "The type of the symbol for the current symbol upload",
			"options": [
				{
					"name": "Apple",
					"value": "Apple"
				},
				{
					"name": "Java Script",
					"value": "JavaScript"
				},
				{
					"name": "Breakpad",
					"value": "Breakpad"
				},
				{
					"name": "Android Proguard",
					"value": "AndroidProguard"
				},
				{
					"name": "UWP",
					"value": "UWP"
				}
			],
			"routing": {
				"send": {
					"property": "symbol_type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbol Uploads Create"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "version",
			"type": "string",
			"default": "",
			"description": "The version number. Optional for Apple. Required for Android.",
			"routing": {
				"send": {
					"property": "version",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbol Uploads Create"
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
						"Crash"
					],
					"operation": [
						"Symbol Uploads Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/symbol_uploads/{symbol_upload_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbol Uploads Delete"
					]
				}
			}
		},
		{
			"displayName": "Symbol Upload ID",
			"name": "symbol_upload_id",
			"required": true,
			"description": "The ID of the symbol upload",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbol Uploads Delete"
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
						"Crash"
					],
					"operation": [
						"Symbol Uploads Delete"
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
						"Crash"
					],
					"operation": [
						"Symbol Uploads Delete"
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
						"Crash"
					],
					"operation": [
						"Symbol Uploads Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/symbol_uploads/{symbol_upload_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbol Uploads Get"
					]
				}
			}
		},
		{
			"displayName": "Symbol Upload ID",
			"name": "symbol_upload_id",
			"required": true,
			"description": "The ID of the symbol upload",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbol Uploads Get"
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
						"Crash"
					],
					"operation": [
						"Symbol Uploads Get"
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
						"Crash"
					],
					"operation": [
						"Symbol Uploads Get"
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
						"Crash"
					],
					"operation": [
						"Symbol Uploads Get"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v0.1/apps/{owner_name}/{app_name}/symbol_uploads/{symbol_upload_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbol Uploads Complete"
					]
				}
			}
		},
		{
			"displayName": "Symbol Upload ID",
			"name": "symbol_upload_id",
			"required": true,
			"description": "The ID of the symbol upload",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbol Uploads Complete"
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
						"Crash"
					],
					"operation": [
						"Symbol Uploads Complete"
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
						"Crash"
					],
					"operation": [
						"Symbol Uploads Complete"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "committed",
			"description": "The desired operation for the symbol upload",
			"options": [
				{
					"name": "Committed",
					"value": "committed"
				},
				{
					"name": "Aborted",
					"value": "aborted"
				}
			],
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbol Uploads Complete"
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
						"Crash"
					],
					"operation": [
						"Symbol Uploads Complete"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/symbol_uploads/{symbol_upload_id}/location",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbol Uploads Get Location"
					]
				}
			}
		},
		{
			"displayName": "Symbol Upload ID",
			"name": "symbol_upload_id",
			"required": true,
			"description": "The ID of the symbol upload",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbol Uploads Get Location"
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
						"Crash"
					],
					"operation": [
						"Symbol Uploads Get Location"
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
						"Crash"
					],
					"operation": [
						"Symbol Uploads Get Location"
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
						"Crash"
					],
					"operation": [
						"Symbol Uploads Get Location"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/symbols",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbols List"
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
						"Crash"
					],
					"operation": [
						"Symbols List"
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
						"Crash"
					],
					"operation": [
						"Symbols List"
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
						"Crash"
					],
					"operation": [
						"Symbols List"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/symbols/{symbol_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbols Get"
					]
				}
			}
		},
		{
			"displayName": "Symbol ID",
			"name": "symbol_id",
			"required": true,
			"description": "The ID of the symbol (uuid of the symbol)",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbols Get"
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
						"Crash"
					],
					"operation": [
						"Symbols Get"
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
						"Crash"
					],
					"operation": [
						"Symbols Get"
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
						"Crash"
					],
					"operation": [
						"Symbols Get"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/symbols/{symbol_id}/ignore",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbols Ignore"
					]
				}
			}
		},
		{
			"displayName": "Symbol ID",
			"name": "symbol_id",
			"required": true,
			"description": "The ID of the symbol (uuid of the symbol)",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbols Ignore"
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
						"Crash"
					],
					"operation": [
						"Symbols Ignore"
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
						"Crash"
					],
					"operation": [
						"Symbols Ignore"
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
						"Crash"
					],
					"operation": [
						"Symbols Ignore"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/symbols/{symbol_id}/location",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbols Get Location"
					]
				}
			}
		},
		{
			"displayName": "Symbol ID",
			"name": "symbol_id",
			"required": true,
			"description": "The ID of the symbol (uuid of the symbol)",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbols Get Location"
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
						"Crash"
					],
					"operation": [
						"Symbols Get Location"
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
						"Crash"
					],
					"operation": [
						"Symbols Get Location"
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
						"Crash"
					],
					"operation": [
						"Symbols Get Location"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/symbols/{symbol_id}/status",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbols Get Status"
					]
				}
			}
		},
		{
			"displayName": "Symbol ID",
			"name": "symbol_id",
			"required": true,
			"description": "The ID of the symbol (uuid of the symbol)",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Crash"
					],
					"operation": [
						"Symbols Get Status"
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
						"Crash"
					],
					"operation": [
						"Symbols Get Status"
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
						"Crash"
					],
					"operation": [
						"Symbols Get Status"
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
						"Crash"
					],
					"operation": [
						"Symbols Get Status"
					]
				}
			}
		},
];
