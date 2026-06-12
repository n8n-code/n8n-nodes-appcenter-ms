import type { INodeProperties } from 'n8n-workflow';

export const errorsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					]
				}
			},
			"options": [
				{
					"name": "Errors App Builds List",
					"value": "Errors App Builds List",
					"action": "Errors App Builds List",
					"description": "List of app builds",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/errors/availableAppBuilds"
						}
					}
				},
				{
					"name": "Errors Available Versions",
					"value": "Errors Available Versions",
					"action": "Errors Available Versions",
					"description": "Get all available versions in the time range.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/errors/available_versions"
						}
					}
				},
				{
					"name": "Errors Counts Per Day",
					"value": "Errors Counts Per Day",
					"action": "Errors Counts Per Day",
					"description": "Count of crashes or errors by day in the time range based the selected versions. If SingleErrorTypeParameter is not provided, defaults to handlederror.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/errors/errorCountsPerDay"
						}
					}
				},
				{
					"name": "Errors Group List",
					"value": "Errors Group List",
					"action": "Errors Group List",
					"description": "List of error groups",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/errors/errorGroups"
						}
					}
				},
				{
					"name": "Errors Error Groups Search",
					"value": "Errors Error Groups Search",
					"action": "Errors Error Groups Search",
					"description": "Error groups list based on search parameters",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/errors/errorGroups/search"
						}
					}
				},
				{
					"name": "Errors Group Details",
					"value": "Errors Group Details",
					"action": "Errors Group Details",
					"description": "Error group details",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/errors/errorGroups/{{$parameter[\"errorGroupId\"]}}"
						}
					}
				},
				{
					"name": "Errors Update State",
					"value": "Errors Update State",
					"action": "Errors Update State",
					"description": "Update error group state",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/errors/errorGroups/{{$parameter[\"errorGroupId\"]}}"
						}
					}
				},
				{
					"name": "Errors Group Counts Per Day",
					"value": "Errors Group Counts Per Day",
					"action": "Errors Group Counts Per Day",
					"description": "Count of errors by day in the time range of the selected error group with selected version",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/errors/errorGroups/{{$parameter[\"errorGroupId\"]}}/errorCountsPerDay"
						}
					}
				},
				{
					"name": "Errors Group Error Free Device Percentages",
					"value": "Errors Group Error Free Device Percentages",
					"action": "Errors Group Error Free Device Percentages",
					"description": "Percentage of error-free devices by day in the time range. Api will return -1 if crash devices is greater than active devices",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/errors/errorGroups/{{$parameter[\"errorGroupId\"]}}/errorfreeDevicePercentages"
						}
					}
				},
				{
					"name": "Errors List For Group",
					"value": "Errors List For Group",
					"action": "Errors List For Group",
					"description": "Get all errors for group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/errors/errorGroups/{{$parameter[\"errorGroupId\"]}}/errors"
						}
					}
				},
				{
					"name": "Errors Latest Error Details",
					"value": "Errors Latest Error Details",
					"action": "Errors Latest Error Details",
					"description": "Latest error details.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/errors/errorGroups/{{$parameter[\"errorGroupId\"]}}/errors/latest"
						}
					}
				},
				{
					"name": "Errors Delete Error",
					"value": "Errors Delete Error",
					"action": "Errors Delete Error",
					"description": "Delete a specific error and related attachments and blobs for an app. Searchable data will not be deleted immediately and may take up to 30 days.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/errors/errorGroups/{{$parameter[\"errorGroupId\"]}}/errors/{{$parameter[\"errorId\"]}}"
						}
					}
				},
				{
					"name": "Errors Get Error Details",
					"value": "Errors Get Error Details",
					"action": "Errors Get Error Details",
					"description": "Error details.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/errors/errorGroups/{{$parameter[\"errorGroupId\"]}}/errors/{{$parameter[\"errorId\"]}}"
						}
					}
				},
				{
					"name": "Errors Error Download",
					"value": "Errors Error Download",
					"action": "Errors Error Download",
					"description": "Download details for a specific error.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/errors/errorGroups/{{$parameter[\"errorGroupId\"]}}/errors/{{$parameter[\"errorId\"]}}/download"
						}
					}
				},
				{
					"name": "Errors Error Location",
					"value": "Errors Error Location",
					"action": "Errors Error Location",
					"description": "Error location.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/errors/errorGroups/{{$parameter[\"errorGroupId\"]}}/errors/{{$parameter[\"errorId\"]}}/location"
						}
					}
				},
				{
					"name": "Errors Error Stack Trace",
					"value": "Errors Error Stack Trace",
					"action": "Errors Error Stack Trace",
					"description": "Error Stacktrace details.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/errors/errorGroups/{{$parameter[\"errorGroupId\"]}}/errors/{{$parameter[\"errorId\"]}}/stacktrace"
						}
					}
				},
				{
					"name": "Errors Group Model Counts",
					"value": "Errors Group Model Counts",
					"action": "Errors Group Model Counts",
					"description": "Top models of the selected error group.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/errors/errorGroups/{{$parameter[\"errorGroupId\"]}}/models"
						}
					}
				},
				{
					"name": "Errors Group Operating System Counts",
					"value": "Errors Group Operating System Counts",
					"action": "Errors Group Operating System Counts",
					"description": "Top OSes of the selected error group.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/errors/errorGroups/{{$parameter[\"errorGroupId\"]}}/operatingSystems"
						}
					}
				},
				{
					"name": "Errors Group Error Stack Trace",
					"value": "Errors Group Error Stack Trace",
					"action": "Errors Group Error Stack Trace",
					"description": "Gets the stack trace for the error group.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/errors/errorGroups/{{$parameter[\"errorGroupId\"]}}/stacktrace"
						}
					}
				},
				{
					"name": "Errors Error Free Device Percentages",
					"value": "Errors Error Free Device Percentages",
					"action": "Errors Error Free Device Percentages",
					"description": "Percentage of error-free devices by day in the time range based on the selected versions. If SingleErrorTypeParameter is not provided, defaults to handlederror. API will return -1 if crash devices is greater than active devices",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/errors/errorfreeDevicePercentages"
						}
					}
				},
				{
					"name": "Errors Get Retention Settings",
					"value": "Errors Get Retention Settings",
					"action": "gets the retention settings in days",
					"description": "gets the retention settings in days",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/errors/retention_settings"
						}
					}
				},
				{
					"name": "Errors Error Search",
					"value": "Errors Error Search",
					"action": "Errors Error Search",
					"description": "Errors list based on search parameters",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/errors/search"
						}
					}
				},
				{
					"name": "Errors Error Attachments",
					"value": "Errors Error Attachments",
					"action": "Errors Error Attachments",
					"description": "List error attachments.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/errors/{{$parameter[\"errorId\"]}}/attachments"
						}
					}
				},
				{
					"name": "Errors Error Attachment Location",
					"value": "Errors Error Attachment Location",
					"action": "Errors Error Attachment Location",
					"description": "Error attachment location.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/errors/{{$parameter[\"errorId\"]}}/attachments/{{$parameter[\"attachmentId\"]}}/location"
						}
					}
				},
				{
					"name": "Errors Error Attachment Text",
					"value": "Errors Error Attachment Text",
					"action": "Errors Error Attachment Text",
					"description": "Error attachment text.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/errors/{{$parameter[\"errorId\"]}}/attachments/{{$parameter[\"attachmentId\"]}}/text"
						}
					}
				},
				{
					"name": "Errors List Session Logs",
					"value": "Errors List Session Logs",
					"action": "Errors List Session Logs",
					"description": "Get session logs by error ID",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/errors/{{$parameter[\"errorId\"]}}/sessionLogs"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/errors/availableAppBuilds",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors App Builds List"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "version",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors App Builds List"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"required": true,
			"description": "Start date time in data in ISO 8601 date time format",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "start",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors App Builds List"
					]
				}
			}
		},
		{
			"displayName": "End",
			"name": "end",
			"description": "Last date time in data in ISO 8601 date time format",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "end",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors App Builds List"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "The maximum number of results to return. (0 will fetch all results till the max number.)",
			"default": 30,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors App Builds List"
					]
				}
			}
		},
		{
			"displayName": "Error Type",
			"name": "errorType",
			"description": "Type of error (handled vs unhandled), including All",
			"default": "all",
			"type": "options",
			"options": [
				{
					"name": "All",
					"value": "all"
				},
				{
					"name": "Unhandled Error",
					"value": "unhandledError"
				},
				{
					"name": "Handled Error",
					"value": "handledError"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "errorType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors App Builds List"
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
						"Errors"
					],
					"operation": [
						"Errors App Builds List"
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
						"Errors"
					],
					"operation": [
						"Errors App Builds List"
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
						"Errors"
					],
					"operation": [
						"Errors App Builds List"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/errors/available_versions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Available Versions"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"required": true,
			"description": "Start date time in data in ISO 8601 date time format",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "start",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Available Versions"
					]
				}
			}
		},
		{
			"displayName": "End",
			"name": "end",
			"description": "Last date time in data in ISO 8601 date time format",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "end",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Available Versions"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "The maximum number of results to return. (0 will fetch all results till the max number.)",
			"default": 30,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Available Versions"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "The offset (starting at 0) of the first result to return. This parameter along with limit is used to perform pagination.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Available Versions"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "A filter as specified in https://github.com/Microsoft/api-guidelines/blob/master/Guidelines.md#97-filtering.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Available Versions"
					]
				}
			}
		},
		{
			"displayName": "Inlinecount",
			"name": "%24inlinecount",
			"description": "Controls whether or not to include a count of all the items across all pages.",
			"default": "none",
			"type": "options",
			"options": [
				{
					"name": "Allpages",
					"value": "allpages"
				},
				{
					"name": "None",
					"value": "none"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "$inlinecount",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Available Versions"
					]
				}
			}
		},
		{
			"displayName": "Error Type",
			"name": "errorType",
			"description": "Type of error (handled vs unhandled), including All",
			"default": "all",
			"type": "options",
			"options": [
				{
					"name": "All",
					"value": "all"
				},
				{
					"name": "Unhandled Error",
					"value": "unhandledError"
				},
				{
					"name": "Handled Error",
					"value": "handledError"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "errorType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Available Versions"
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
						"Errors"
					],
					"operation": [
						"Errors Available Versions"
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
						"Errors"
					],
					"operation": [
						"Errors Available Versions"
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
						"Errors"
					],
					"operation": [
						"Errors Available Versions"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/errors/errorCountsPerDay",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Counts Per Day"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "version",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Counts Per Day"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"required": true,
			"description": "Start date time in data in ISO 8601 date time format",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "start",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Counts Per Day"
					]
				}
			}
		},
		{
			"displayName": "End",
			"name": "end",
			"description": "Last date time in data in ISO 8601 date time format",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "end",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Counts Per Day"
					]
				}
			}
		},
		{
			"displayName": "App Build",
			"name": "app_build",
			"description": "app build",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "app_build",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Counts Per Day"
					]
				}
			}
		},
		{
			"displayName": "Error Type",
			"name": "errorType",
			"description": "Type of error (handled vs unhandled), excluding All",
			"default": "unhandledError",
			"type": "options",
			"options": [
				{
					"name": "Unhandled Error",
					"value": "unhandledError"
				},
				{
					"name": "Handled Error",
					"value": "handledError"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "errorType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Counts Per Day"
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
						"Errors"
					],
					"operation": [
						"Errors Counts Per Day"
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
						"Errors"
					],
					"operation": [
						"Errors Counts Per Day"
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
						"Errors"
					],
					"operation": [
						"Errors Counts Per Day"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/errors/errorGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group List"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "version",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group List"
					]
				}
			}
		},
		{
			"displayName": "App Build",
			"name": "app_build",
			"description": "app build",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "app_build",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group List"
					]
				}
			}
		},
		{
			"displayName": "Group State",
			"name": "groupState",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "groupState",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group List"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"required": true,
			"description": "Start date time in data in ISO 8601 date time format",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "start",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group List"
					]
				}
			}
		},
		{
			"displayName": "End",
			"name": "end",
			"description": "Last date time in data in ISO 8601 date time format",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "end",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group List"
					]
				}
			}
		},
		{
			"displayName": "Orderby",
			"name": "%24orderby",
			"description": "controls the sorting order and sorting based on which column",
			"default": "count desc",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderby",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group List"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "The maximum number of results to return. (0 will fetch all results till the max number.)",
			"default": 30,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group List"
					]
				}
			}
		},
		{
			"displayName": "Error Type",
			"name": "errorType",
			"description": "Type of error (handled vs unhandled), including All",
			"default": "all",
			"type": "options",
			"options": [
				{
					"name": "All",
					"value": "all"
				},
				{
					"name": "Unhandled Error",
					"value": "unhandledError"
				},
				{
					"name": "Handled Error",
					"value": "handledError"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "errorType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group List"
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
						"Errors"
					],
					"operation": [
						"Errors Group List"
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
						"Errors"
					],
					"operation": [
						"Errors Group List"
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
						"Errors"
					],
					"operation": [
						"Errors Group List"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/errors/errorGroups/search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Groups Search"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "A filter as specified in OData notation",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Groups Search"
					]
				}
			}
		},
		{
			"displayName": "Q",
			"name": "q",
			"description": "A query string",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "q",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Groups Search"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"description": "It controls the order of sorting",
			"default": "desc",
			"type": "options",
			"options": [
				{
					"name": "Desc",
					"value": "desc"
				},
				{
					"name": "Asc",
					"value": "asc"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Groups Search"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "sort",
			"description": "It controls the sort based on specified field",
			"default": "matchingReportsCount",
			"type": "options",
			"options": [
				{
					"name": "Matching Reports Count",
					"value": "matchingReportsCount"
				},
				{
					"name": "Exception Class Name",
					"value": "exceptionClassName"
				},
				{
					"name": "Exception Message",
					"value": "exceptionMessage"
				},
				{
					"name": "Exception Method",
					"value": "exceptionMethod"
				},
				{
					"name": "Last Occurrence",
					"value": "lastOccurrence"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "sort",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Groups Search"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "The maximum number of results to return",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Groups Search"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "The offset (starting at 0) of the first result to return. This parameter along with limit is used to perform pagination.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Groups Search"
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
						"Errors"
					],
					"operation": [
						"Errors Error Groups Search"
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
						"Errors"
					],
					"operation": [
						"Errors Error Groups Search"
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
						"Errors"
					],
					"operation": [
						"Errors Error Groups Search"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/errors/errorGroups/{errorGroupId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group Details"
					]
				}
			}
		},
		{
			"displayName": "Error Group ID",
			"name": "errorGroupId",
			"required": true,
			"description": "The id of the error group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group Details"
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
						"Errors"
					],
					"operation": [
						"Errors Group Details"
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
						"Errors"
					],
					"operation": [
						"Errors Group Details"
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
						"Errors"
					],
					"operation": [
						"Errors Group Details"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v0.1/apps/{owner_name}/{app_name}/errors/errorGroups/{errorGroupId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Update State"
					]
				}
			}
		},
		{
			"displayName": "Error Group ID",
			"name": "errorGroupId",
			"required": true,
			"description": "The id of the error group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Update State"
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
						"Errors"
					],
					"operation": [
						"Errors Update State"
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
						"Errors"
					],
					"operation": [
						"Errors Update State"
					]
				}
			}
		},
		{
			"displayName": "Annotation",
			"name": "annotation",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "annotation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Update State"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "State",
			"name": "state",
			"type": "options",
			"default": "open",
			"options": [
				{
					"name": "Open",
					"value": "open"
				},
				{
					"name": "Closed",
					"value": "closed"
				},
				{
					"name": "Ignored",
					"value": "ignored"
				}
			],
			"routing": {
				"send": {
					"property": "state",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Update State"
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
						"Errors"
					],
					"operation": [
						"Errors Update State"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/errors/errorGroups/{errorGroupId}/errorCountsPerDay",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group Counts Per Day"
					]
				}
			}
		},
		{
			"displayName": "Error Group ID",
			"name": "errorGroupId",
			"required": true,
			"description": "The id of the error group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group Counts Per Day"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "version",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group Counts Per Day"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"required": true,
			"description": "Start date time in data in ISO 8601 date time format",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "start",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group Counts Per Day"
					]
				}
			}
		},
		{
			"displayName": "End",
			"name": "end",
			"description": "Last date time in data in ISO 8601 date time format",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "end",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group Counts Per Day"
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
						"Errors"
					],
					"operation": [
						"Errors Group Counts Per Day"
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
						"Errors"
					],
					"operation": [
						"Errors Group Counts Per Day"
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
						"Errors"
					],
					"operation": [
						"Errors Group Counts Per Day"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/errors/errorGroups/{errorGroupId}/errorfreeDevicePercentages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group Error Free Device Percentages"
					]
				}
			}
		},
		{
			"displayName": "Error Group ID",
			"name": "errorGroupId",
			"required": true,
			"description": "The id of the error group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group Error Free Device Percentages"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"required": true,
			"description": "Start date time in data in ISO 8601 date time format",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "start",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group Error Free Device Percentages"
					]
				}
			}
		},
		{
			"displayName": "End",
			"name": "end",
			"description": "Last date time in data in ISO 8601 date time format",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "end",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group Error Free Device Percentages"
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
						"Errors"
					],
					"operation": [
						"Errors Group Error Free Device Percentages"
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
						"Errors"
					],
					"operation": [
						"Errors Group Error Free Device Percentages"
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
						"Errors"
					],
					"operation": [
						"Errors Group Error Free Device Percentages"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/errors/errorGroups/{errorGroupId}/errors",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors List For Group"
					]
				}
			}
		},
		{
			"displayName": "Error Group ID",
			"name": "errorGroupId",
			"required": true,
			"description": "The id of the error group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors List For Group"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"required": true,
			"description": "Start date time in data in ISO 8601 date time format",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "start",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors List For Group"
					]
				}
			}
		},
		{
			"displayName": "End",
			"name": "end",
			"description": "Last date time in data in ISO 8601 date time format",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "end",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors List For Group"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "The maximum number of results to return. (0 will fetch all results till the max number.)",
			"default": 30,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors List For Group"
					]
				}
			}
		},
		{
			"displayName": "Model",
			"name": "model",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "model",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors List For Group"
					]
				}
			}
		},
		{
			"displayName": "Os",
			"name": "os",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "os",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors List For Group"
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
						"Errors"
					],
					"operation": [
						"Errors List For Group"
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
						"Errors"
					],
					"operation": [
						"Errors List For Group"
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
						"Errors"
					],
					"operation": [
						"Errors List For Group"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/errors/errorGroups/{errorGroupId}/errors/latest",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Latest Error Details"
					]
				}
			}
		},
		{
			"displayName": "Error Group ID",
			"name": "errorGroupId",
			"required": true,
			"description": "The id of the error group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Latest Error Details"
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
						"Errors"
					],
					"operation": [
						"Errors Latest Error Details"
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
						"Errors"
					],
					"operation": [
						"Errors Latest Error Details"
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
						"Errors"
					],
					"operation": [
						"Errors Latest Error Details"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/errors/errorGroups/{errorGroupId}/errors/{errorId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Delete Error"
					]
				}
			}
		},
		{
			"displayName": "Error Group ID",
			"name": "errorGroupId",
			"required": true,
			"description": "The id of the error group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Delete Error"
					]
				}
			}
		},
		{
			"displayName": "Error ID",
			"name": "errorId",
			"required": true,
			"description": "The id of the error",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Delete Error"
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
						"Errors"
					],
					"operation": [
						"Errors Delete Error"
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
						"Errors"
					],
					"operation": [
						"Errors Delete Error"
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
						"Errors"
					],
					"operation": [
						"Errors Delete Error"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/errors/errorGroups/{errorGroupId}/errors/{errorId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Get Error Details"
					]
				}
			}
		},
		{
			"displayName": "Error Group ID",
			"name": "errorGroupId",
			"required": true,
			"description": "The id of the error group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Get Error Details"
					]
				}
			}
		},
		{
			"displayName": "Error ID",
			"name": "errorId",
			"required": true,
			"description": "The id of the error",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Get Error Details"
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
						"Errors"
					],
					"operation": [
						"Errors Get Error Details"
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
						"Errors"
					],
					"operation": [
						"Errors Get Error Details"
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
						"Errors"
					],
					"operation": [
						"Errors Get Error Details"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/errors/errorGroups/{errorGroupId}/errors/{errorId}/download",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Download"
					]
				}
			}
		},
		{
			"displayName": "Error Group ID",
			"name": "errorGroupId",
			"required": true,
			"description": "The id of the error group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Download"
					]
				}
			}
		},
		{
			"displayName": "Error ID",
			"name": "errorId",
			"required": true,
			"description": "The id of the error",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Download"
					]
				}
			}
		},
		{
			"displayName": "Format",
			"name": "format",
			"description": "the format of the crash log",
			"default": "json",
			"type": "options",
			"options": [
				{
					"name": "JSON",
					"value": "json"
				},
				{
					"name": "Txt",
					"value": "txt"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "format",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Download"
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
						"Errors"
					],
					"operation": [
						"Errors Error Download"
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
						"Errors"
					],
					"operation": [
						"Errors Error Download"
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
						"Errors"
					],
					"operation": [
						"Errors Error Download"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/errors/errorGroups/{errorGroupId}/errors/{errorId}/location",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Location"
					]
				}
			}
		},
		{
			"displayName": "Error Group ID",
			"name": "errorGroupId",
			"required": true,
			"description": "The id of the error group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Location"
					]
				}
			}
		},
		{
			"displayName": "Error ID",
			"name": "errorId",
			"required": true,
			"description": "The id of the error",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Location"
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
						"Errors"
					],
					"operation": [
						"Errors Error Location"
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
						"Errors"
					],
					"operation": [
						"Errors Error Location"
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
						"Errors"
					],
					"operation": [
						"Errors Error Location"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/errors/errorGroups/{errorGroupId}/errors/{errorId}/stacktrace",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Stack Trace"
					]
				}
			}
		},
		{
			"displayName": "Error Group ID",
			"name": "errorGroupId",
			"required": true,
			"description": "The id of the error group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Stack Trace"
					]
				}
			}
		},
		{
			"displayName": "Error ID",
			"name": "errorId",
			"required": true,
			"description": "The id of the error",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Stack Trace"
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
						"Errors"
					],
					"operation": [
						"Errors Error Stack Trace"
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
						"Errors"
					],
					"operation": [
						"Errors Error Stack Trace"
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
						"Errors"
					],
					"operation": [
						"Errors Error Stack Trace"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/errors/errorGroups/{errorGroupId}/models",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group Model Counts"
					]
				}
			}
		},
		{
			"displayName": "Error Group ID",
			"name": "errorGroupId",
			"required": true,
			"description": "The id of the error group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group Model Counts"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "The maximum number of results to return. (0 will fetch all results till the max number.)",
			"default": 30,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group Model Counts"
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
						"Errors"
					],
					"operation": [
						"Errors Group Model Counts"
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
						"Errors"
					],
					"operation": [
						"Errors Group Model Counts"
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
						"Errors"
					],
					"operation": [
						"Errors Group Model Counts"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/errors/errorGroups/{errorGroupId}/operatingSystems",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group Operating System Counts"
					]
				}
			}
		},
		{
			"displayName": "Error Group ID",
			"name": "errorGroupId",
			"required": true,
			"description": "The id of the error group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group Operating System Counts"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "The maximum number of results to return. (0 will fetch all results till the max number.)",
			"default": 30,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group Operating System Counts"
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
						"Errors"
					],
					"operation": [
						"Errors Group Operating System Counts"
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
						"Errors"
					],
					"operation": [
						"Errors Group Operating System Counts"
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
						"Errors"
					],
					"operation": [
						"Errors Group Operating System Counts"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/errors/errorGroups/{errorGroupId}/stacktrace",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group Error Stack Trace"
					]
				}
			}
		},
		{
			"displayName": "Error Group ID",
			"name": "errorGroupId",
			"required": true,
			"description": "The id of the error group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Group Error Stack Trace"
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
						"Errors"
					],
					"operation": [
						"Errors Group Error Stack Trace"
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
						"Errors"
					],
					"operation": [
						"Errors Group Error Stack Trace"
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
						"Errors"
					],
					"operation": [
						"Errors Group Error Stack Trace"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/errors/errorfreeDevicePercentages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Free Device Percentages"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"required": true,
			"description": "Start date time in data in ISO 8601 date time format",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "start",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Free Device Percentages"
					]
				}
			}
		},
		{
			"displayName": "End",
			"name": "end",
			"description": "Last date time in data in ISO 8601 date time format",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "end",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Free Device Percentages"
					]
				}
			}
		},
		{
			"displayName": "Versions",
			"name": "versions",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "versions",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Free Device Percentages"
					]
				}
			}
		},
		{
			"displayName": "App Build",
			"name": "app_build",
			"description": "app build",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "app_build",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Free Device Percentages"
					]
				}
			}
		},
		{
			"displayName": "Error Type",
			"name": "errorType",
			"description": "Type of error (handled vs unhandled), excluding All",
			"default": "unhandledError",
			"type": "options",
			"options": [
				{
					"name": "Unhandled Error",
					"value": "unhandledError"
				},
				{
					"name": "Handled Error",
					"value": "handledError"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "errorType",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Free Device Percentages"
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
						"Errors"
					],
					"operation": [
						"Errors Error Free Device Percentages"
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
						"Errors"
					],
					"operation": [
						"Errors Error Free Device Percentages"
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
						"Errors"
					],
					"operation": [
						"Errors Error Free Device Percentages"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/errors/retention_settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Get Retention Settings"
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
						"Errors"
					],
					"operation": [
						"Errors Get Retention Settings"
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
						"Errors"
					],
					"operation": [
						"Errors Get Retention Settings"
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
						"Errors"
					],
					"operation": [
						"Errors Get Retention Settings"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/errors/search",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Search"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "A filter as specified in OData notation",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Search"
					]
				}
			}
		},
		{
			"displayName": "Q",
			"name": "q",
			"description": "A query string",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "q",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Search"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"description": "It controls the order of sorting",
			"default": "desc",
			"type": "options",
			"options": [
				{
					"name": "Desc",
					"value": "desc"
				},
				{
					"name": "Asc",
					"value": "asc"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Search"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "sort",
			"description": "It controls the sort based on specified field",
			"default": "timestamp",
			"type": "options",
			"options": [
				{
					"name": "Timestamp",
					"value": "timestamp"
				},
				{
					"name": "Error Group ID",
					"value": "errorGroupId"
				},
				{
					"name": "Exception Class Name",
					"value": "exceptionClassName"
				},
				{
					"name": "Exception File",
					"value": "exceptionFile"
				},
				{
					"name": "Exception Line",
					"value": "exceptionLine"
				},
				{
					"name": "Exception Message",
					"value": "exceptionMessage"
				},
				{
					"name": "Exception Method",
					"value": "exceptionMethod"
				},
				{
					"name": "Device Name",
					"value": "deviceName"
				},
				{
					"name": "Os Version",
					"value": "osVersion"
				},
				{
					"name": "User ID",
					"value": "userId"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "sort",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Search"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "The maximum number of results to return",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$top",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Search"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "%24skip",
			"description": "The offset (starting at 0) of the first result to return. This parameter along with limit is used to perform pagination.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "$skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Search"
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
						"Errors"
					],
					"operation": [
						"Errors Error Search"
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
						"Errors"
					],
					"operation": [
						"Errors Error Search"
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
						"Errors"
					],
					"operation": [
						"Errors Error Search"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/errors/{errorId}/attachments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Attachments"
					]
				}
			}
		},
		{
			"displayName": "Error ID",
			"name": "errorId",
			"required": true,
			"description": "The id of the error",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Attachments"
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
						"Errors"
					],
					"operation": [
						"Errors Error Attachments"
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
						"Errors"
					],
					"operation": [
						"Errors Error Attachments"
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
						"Errors"
					],
					"operation": [
						"Errors Error Attachments"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/errors/{errorId}/attachments/{attachmentId}/location",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Attachment Location"
					]
				}
			}
		},
		{
			"displayName": "Error ID",
			"name": "errorId",
			"required": true,
			"description": "The id of the error",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Attachment Location"
					]
				}
			}
		},
		{
			"displayName": "Attachment ID",
			"name": "attachmentId",
			"required": true,
			"description": "Error attachment id.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Attachment Location"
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
						"Errors"
					],
					"operation": [
						"Errors Error Attachment Location"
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
						"Errors"
					],
					"operation": [
						"Errors Error Attachment Location"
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
						"Errors"
					],
					"operation": [
						"Errors Error Attachment Location"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/errors/{errorId}/attachments/{attachmentId}/text",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Attachment Text"
					]
				}
			}
		},
		{
			"displayName": "Error ID",
			"name": "errorId",
			"required": true,
			"description": "The id of the error",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Attachment Text"
					]
				}
			}
		},
		{
			"displayName": "Attachment ID",
			"name": "attachmentId",
			"required": true,
			"description": "Error attachment id.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors Error Attachment Text"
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
						"Errors"
					],
					"operation": [
						"Errors Error Attachment Text"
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
						"Errors"
					],
					"operation": [
						"Errors Error Attachment Text"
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
						"Errors"
					],
					"operation": [
						"Errors Error Attachment Text"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/errors/{errorId}/sessionLogs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors List Session Logs"
					]
				}
			}
		},
		{
			"displayName": "Error ID",
			"name": "errorId",
			"required": true,
			"description": "The id of the error",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors List Session Logs"
					]
				}
			}
		},
		{
			"displayName": "Date",
			"name": "date",
			"description": "Date of data requested",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Errors"
					],
					"operation": [
						"Errors List Session Logs"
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
						"Errors"
					],
					"operation": [
						"Errors List Session Logs"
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
						"Errors"
					],
					"operation": [
						"Errors List Session Logs"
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
						"Errors"
					],
					"operation": [
						"Errors List Session Logs"
					]
				}
			}
		},
];
