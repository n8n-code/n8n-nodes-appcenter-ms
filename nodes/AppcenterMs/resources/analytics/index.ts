import type { INodeProperties } from 'n8n-workflow';

export const analyticsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					]
				}
			},
			"options": [
				{
					"name": "Analytics Device Counts",
					"value": "Analytics Device Counts",
					"action": "Analytics Device Counts",
					"description": "Count of active devices by interval in the time range.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/active_device_counts"
						}
					}
				},
				{
					"name": "Analytics List Audiences",
					"value": "Analytics List Audiences",
					"action": "Analytics List Audiences",
					"description": "Get list of audiences.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/audiences"
						}
					}
				},
				{
					"name": "Analytics Test Audience",
					"value": "Analytics Test Audience",
					"action": "Analytics Test Audience",
					"description": "Tests audience definition.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/audiences/definition/test"
						}
					}
				},
				{
					"name": "Analytics List Custom Properties",
					"value": "Analytics List Custom Properties",
					"action": "Analytics List Custom Properties",
					"description": "Get list of custom properties.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/audiences/metadata/custom_properties"
						}
					}
				},
				{
					"name": "Analytics List Device Properties",
					"value": "Analytics List Device Properties",
					"action": "Analytics List Device Properties",
					"description": "Get list of device properties.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/audiences/metadata/device_properties"
						}
					}
				},
				{
					"name": "Analytics List Device Property Values",
					"value": "Analytics List Device Property Values",
					"action": "Analytics List Device Property Values",
					"description": "Get list of device property values.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/audiences/metadata/device_properties/{{$parameter[\"property_name\"]}}/values"
						}
					}
				},
				{
					"name": "Analytics Delete Audience",
					"value": "Analytics Delete Audience",
					"action": "Analytics Delete Audience",
					"description": "Deletes audience definition.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/audiences/{{$parameter[\"audience_name\"]}}"
						}
					}
				},
				{
					"name": "Analytics Get Audience",
					"value": "Analytics Get Audience",
					"action": "Analytics Get Audience",
					"description": "Gets audience definition.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/audiences/{{$parameter[\"audience_name\"]}}"
						}
					}
				},
				{
					"name": "Analytics Audience Name Exists",
					"value": "Analytics Audience Name Exists",
					"action": "Analytics Audience Name Exists",
					"description": "Returns whether audience definition exists.",
					"routing": {
						"request": {
							"method": "HEAD",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/audiences/{{$parameter[\"audience_name\"]}}"
						}
					}
				},
				{
					"name": "Analytics Create Or Update Audience",
					"value": "Analytics Create Or Update Audience",
					"action": "Analytics Create Or Update Audience",
					"description": "Creates or updates audience definition.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/audiences/{{$parameter[\"audience_name\"]}}"
						}
					}
				},
				{
					"name": "Analytics Crash Groups Totals",
					"value": "Analytics Crash Groups Totals",
					"action": "Analytics Crash Groups Totals",
					"description": "Overall crashes and affected users count of the selected crash groups with selected versions.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/crash_groups"
						}
					}
				},
				{
					"name": "Analytics Distribution Release Counts",
					"value": "Analytics Distribution Release Counts",
					"action": "Analytics Distribution Release Counts",
					"description": "Count of total downloads for the provided distribution releases.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/distribution/release_counts"
						}
					}
				},
				{
					"name": "Analytics Events Delete Logs",
					"value": "Analytics Events Delete Logs",
					"action": "Analytics Events Delete Logs",
					"description": "Delete the set of Events with the specified event names.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/event_logs/{{$parameter[\"event_name\"]}}"
						}
					}
				},
				{
					"name": "Analytics Events",
					"value": "Analytics Events",
					"action": "Analytics Events",
					"description": "Count of active events in the time range ordered by event.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/events"
						}
					}
				},
				{
					"name": "Analytics Events Delete",
					"value": "Analytics Events Delete",
					"action": "Analytics Events Delete",
					"description": "Delete the set of Events with the specified event names.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/events/{{$parameter[\"event_name\"]}}"
						}
					}
				},
				{
					"name": "Analytics Event Per Device Count",
					"value": "Analytics Event Per Device Count",
					"action": "Analytics Event Per Device Count",
					"description": "Count of events per device by interval in the time range.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/events/{{$parameter[\"event_name\"]}}/count_per_device"
						}
					}
				},
				{
					"name": "Analytics Event Per Session Count",
					"value": "Analytics Event Per Session Count",
					"action": "Analytics Event Per Session Count",
					"description": "Count of events per session by interval in the time range.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/events/{{$parameter[\"event_name\"]}}/count_per_session"
						}
					}
				},
				{
					"name": "Analytics Event Device Count",
					"value": "Analytics Event Device Count",
					"action": "Analytics Event Device Count",
					"description": "Count of devices for an event by interval in the time range.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/events/{{$parameter[\"event_name\"]}}/device_count"
						}
					}
				},
				{
					"name": "Analytics Event Count",
					"value": "Analytics Event Count",
					"action": "Analytics Event Count",
					"description": "Count of events by interval in the time range.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/events/{{$parameter[\"event_name\"]}}/event_count"
						}
					}
				},
				{
					"name": "Analytics Event Properties",
					"value": "Analytics Event Properties",
					"action": "Analytics Event Properties",
					"description": "Event properties.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/events/{{$parameter[\"event_name\"]}}/properties"
						}
					}
				},
				{
					"name": "Analytics Event Property Counts",
					"value": "Analytics Event Property Counts",
					"action": "Analytics Event Property Counts",
					"description": "Event properties value counts during the time range in descending order.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/events/{{$parameter[\"event_name\"]}}/properties/{{$parameter[\"event_property_name\"]}}/counts"
						}
					}
				},
				{
					"name": "Analytics Generic Log Flow",
					"value": "Analytics Generic Log Flow",
					"action": "Analytics Generic Log Flow",
					"description": "Logs received between the specified start time and the current time. The API will return a maximum of 100 logs per call.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/generic_log_flow"
						}
					}
				},
				{
					"name": "Analytics Language Counts",
					"value": "Analytics Language Counts",
					"action": "Analytics Language Counts",
					"description": "Languages in the time range.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/languages"
						}
					}
				},
				{
					"name": "Analytics Log Flow",
					"value": "Analytics Log Flow",
					"action": "Analytics Log Flow",
					"description": "Logs received between the specified start time and the current time. The API will return a maximum of 100 logs per call.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/log_flow"
						}
					}
				},
				{
					"name": "Analytics Model Counts",
					"value": "Analytics Model Counts",
					"action": "Analytics Model Counts",
					"description": "Models in the time range.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/models"
						}
					}
				},
				{
					"name": "Analytics Operating System Counts",
					"value": "Analytics Operating System Counts",
					"action": "Analytics Operating System Counts",
					"description": "OSes in the time range.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/oses"
						}
					}
				},
				{
					"name": "Analytics Place Counts",
					"value": "Analytics Place Counts",
					"action": "Analytics Place Counts",
					"description": "Places in the time range.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/places"
						}
					}
				},
				{
					"name": "Analytics Session Counts",
					"value": "Analytics Session Counts",
					"action": "Analytics Session Counts",
					"description": "Count of sessions in the time range.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/session_counts"
						}
					}
				},
				{
					"name": "Analytics Session Durations Distribution",
					"value": "Analytics Session Durations Distribution",
					"action": "Analytics Session Durations Distribution",
					"description": "Gets session duration.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/session_durations_distribution"
						}
					}
				},
				{
					"name": "Analytics Per Device Counts",
					"value": "Analytics Per Device Counts",
					"action": "Analytics Per Device Counts",
					"description": "Count of sessions per device in the time range.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/sessions_per_device"
						}
					}
				},
				{
					"name": "Analytics Versions",
					"value": "Analytics Versions",
					"action": "Analytics Versions",
					"description": "Count of active versions in the time range ordered by version.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/analytics/versions"
						}
					}
				},
				{
					"name": "Crashes List Session Logs",
					"value": "Crashes List Session Logs",
					"action": "Crashes List Session Logs",
					"description": "Get session logs by crash ID",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/crashes/{{$parameter[\"crash_id\"]}}/session_logs"
						}
					}
				},
				{
					"name": "App Block Logs",
					"value": "App Block Logs",
					"action": "App Block Logs",
					"description": "**Warning, this operation is not reversible.** \n\nA successful call to this API will permanently stop ingesting any logs received via SDK by app_id, and cannot be restored. We advise caution when using this API, it is designed to permanently disable an app_id.\n",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/devices/block_logs"
						}
					}
				},
				{
					"name": "Devices Block Logs",
					"value": "Devices Block Logs",
					"action": "Devices Block Logs",
					"description": "**Warning, this operation is not reversible.**\n\n A successful call to this API will permanently stop ingesting any logs received via SDK for the given installation ID, and cannot be restored. We advise caution when using this API, it is designed to permanently disable collection from a specific installation of the app on a device, usually following the request from a user.\n",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/devices/block_logs/{{$parameter[\"install_id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/analytics/active_device_counts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Device Counts"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"required": true,
			"description": "Start date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Device Counts"
					]
				}
			}
		},
		{
			"displayName": "End",
			"name": "end",
			"description": "Last date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Device Counts"
					]
				}
			}
		},
		{
			"displayName": "Versions",
			"name": "versions",
			"description": "To select specific application versions",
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
						"Analytics"
					],
					"operation": [
						"Analytics Device Counts"
					]
				}
			}
		},
		{
			"displayName": "App Build",
			"name": "app_build",
			"description": "Application build number. If build number is specified than multiple versions are not allowed.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Device Counts"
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
						"Analytics"
					],
					"operation": [
						"Analytics Device Counts"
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
						"Analytics"
					],
					"operation": [
						"Analytics Device Counts"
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
						"Analytics"
					],
					"operation": [
						"Analytics Device Counts"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/analytics/audiences",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics List Audiences"
					]
				}
			}
		},
		{
			"displayName": "Include Disabled",
			"name": "include_disabled",
			"description": "Include disabled audience definitions",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "include_disabled",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics List Audiences"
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
						"Analytics"
					],
					"operation": [
						"Analytics List Audiences"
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
						"Analytics"
					],
					"operation": [
						"Analytics List Audiences"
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
						"Analytics"
					],
					"operation": [
						"Analytics List Audiences"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/analytics/audiences/definition/test",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Test Audience"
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
						"Analytics"
					],
					"operation": [
						"Analytics Test Audience"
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
						"Analytics"
					],
					"operation": [
						"Analytics Test Audience"
					]
				}
			}
		},
		{
			"displayName": "Custom Properties",
			"name": "custom_properties",
			"type": "json",
			"default": "{}",
			"description": "Custom properties used in the definition.",
			"routing": {
				"send": {
					"property": "custom_properties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Test Audience"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Definition",
			"name": "definition",
			"type": "string",
			"default": "",
			"description": "Audience definition in OData format.",
			"routing": {
				"send": {
					"property": "definition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Test Audience"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "Audience description.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Test Audience"
					]
				}
			}
		},
		{
			"displayName": "Enabled",
			"name": "enabled",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "enabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Test Audience"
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
						"Analytics"
					],
					"operation": [
						"Analytics Test Audience"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/analytics/audiences/metadata/custom_properties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics List Custom Properties"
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
						"Analytics"
					],
					"operation": [
						"Analytics List Custom Properties"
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
						"Analytics"
					],
					"operation": [
						"Analytics List Custom Properties"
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
						"Analytics"
					],
					"operation": [
						"Analytics List Custom Properties"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/analytics/audiences/metadata/device_properties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics List Device Properties"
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
						"Analytics"
					],
					"operation": [
						"Analytics List Device Properties"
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
						"Analytics"
					],
					"operation": [
						"Analytics List Device Properties"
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
						"Analytics"
					],
					"operation": [
						"Analytics List Device Properties"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/analytics/audiences/metadata/device_properties/{property_name}/values",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics List Device Property Values"
					]
				}
			}
		},
		{
			"displayName": "Property Name",
			"name": "property_name",
			"required": true,
			"description": "Device property",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics List Device Property Values"
					]
				}
			}
		},
		{
			"displayName": "Contains",
			"name": "contains",
			"description": "Contains string",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "contains",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics List Device Property Values"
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
						"Analytics"
					],
					"operation": [
						"Analytics List Device Property Values"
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
						"Analytics"
					],
					"operation": [
						"Analytics List Device Property Values"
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
						"Analytics"
					],
					"operation": [
						"Analytics List Device Property Values"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/analytics/audiences/{audience_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Delete Audience"
					]
				}
			}
		},
		{
			"displayName": "Audience Name",
			"name": "audience_name",
			"required": true,
			"description": "The name of the audience",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Delete Audience"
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
						"Analytics"
					],
					"operation": [
						"Analytics Delete Audience"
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
						"Analytics"
					],
					"operation": [
						"Analytics Delete Audience"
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
						"Analytics"
					],
					"operation": [
						"Analytics Delete Audience"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/analytics/audiences/{audience_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Get Audience"
					]
				}
			}
		},
		{
			"displayName": "Audience Name",
			"name": "audience_name",
			"required": true,
			"description": "The name of the audience",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Get Audience"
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
						"Analytics"
					],
					"operation": [
						"Analytics Get Audience"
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
						"Analytics"
					],
					"operation": [
						"Analytics Get Audience"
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
						"Analytics"
					],
					"operation": [
						"Analytics Get Audience"
					]
				}
			}
		},
		{
			"displayName": "HEAD /v0.1/apps/{owner_name}/{app_name}/analytics/audiences/{audience_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Audience Name Exists"
					]
				}
			}
		},
		{
			"displayName": "Audience Name",
			"name": "audience_name",
			"required": true,
			"description": "The name of the audience",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Audience Name Exists"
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
						"Analytics"
					],
					"operation": [
						"Analytics Audience Name Exists"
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
						"Analytics"
					],
					"operation": [
						"Analytics Audience Name Exists"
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
						"Analytics"
					],
					"operation": [
						"Analytics Audience Name Exists"
					]
				}
			}
		},
		{
			"displayName": "PUT /v0.1/apps/{owner_name}/{app_name}/analytics/audiences/{audience_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Create Or Update Audience"
					]
				}
			}
		},
		{
			"displayName": "Audience Name",
			"name": "audience_name",
			"required": true,
			"description": "The name of the audience",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Create Or Update Audience"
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
						"Analytics"
					],
					"operation": [
						"Analytics Create Or Update Audience"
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
						"Analytics"
					],
					"operation": [
						"Analytics Create Or Update Audience"
					]
				}
			}
		},
		{
			"displayName": "Custom Properties",
			"name": "custom_properties",
			"type": "json",
			"default": "{}",
			"description": "Custom properties used in the definition.",
			"routing": {
				"send": {
					"property": "custom_properties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Create Or Update Audience"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Definition",
			"name": "definition",
			"type": "string",
			"default": "",
			"description": "Audience definition in OData format.",
			"routing": {
				"send": {
					"property": "definition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Create Or Update Audience"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "Audience description.",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Create Or Update Audience"
					]
				}
			}
		},
		{
			"displayName": "Enabled",
			"name": "enabled",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "enabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Create Or Update Audience"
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
						"Analytics"
					],
					"operation": [
						"Analytics Create Or Update Audience"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/analytics/crash_groups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Crash Groups Totals"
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
						"Analytics"
					],
					"operation": [
						"Analytics Crash Groups Totals"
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
						"Analytics"
					],
					"operation": [
						"Analytics Crash Groups Totals"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Crash Groups",
			"name": "crash_groups",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "crash_groups",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Crash Groups Totals"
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
						"Analytics"
					],
					"operation": [
						"Analytics Crash Groups Totals"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/analytics/distribution/release_counts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Distribution Release Counts"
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
						"Analytics"
					],
					"operation": [
						"Analytics Distribution Release Counts"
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
						"Analytics"
					],
					"operation": [
						"Analytics Distribution Release Counts"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Releases",
			"name": "releases",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "releases",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Distribution Release Counts"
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
						"Analytics"
					],
					"operation": [
						"Analytics Distribution Release Counts"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/analytics/event_logs/{event_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Events Delete Logs"
					]
				}
			}
		},
		{
			"displayName": "Event Name",
			"name": "event_name",
			"required": true,
			"description": "The id of the event.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Events Delete Logs"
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
						"Analytics"
					],
					"operation": [
						"Analytics Events Delete Logs"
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
						"Analytics"
					],
					"operation": [
						"Analytics Events Delete Logs"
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
						"Analytics"
					],
					"operation": [
						"Analytics Events Delete Logs"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/analytics/events",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Events"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"required": true,
			"description": "Start date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Events"
					]
				}
			}
		},
		{
			"displayName": "End",
			"name": "end",
			"description": "Last date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Events"
					]
				}
			}
		},
		{
			"displayName": "Versions",
			"name": "versions",
			"description": "To select specific application versions",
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
						"Analytics"
					],
					"operation": [
						"Analytics Events"
					]
				}
			}
		},
		{
			"displayName": "Event Name",
			"name": "event_name",
			"description": "To select the specific events.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "event_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Events"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "The maximum number of results to return. (0 will fetch all results)",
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
						"Analytics"
					],
					"operation": [
						"Analytics Events"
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
						"Analytics"
					],
					"operation": [
						"Analytics Events"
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
						"Analytics"
					],
					"operation": [
						"Analytics Events"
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
						"Analytics"
					],
					"operation": [
						"Analytics Events"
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
						"Analytics"
					],
					"operation": [
						"Analytics Events"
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
						"Analytics"
					],
					"operation": [
						"Analytics Events"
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
						"Analytics"
					],
					"operation": [
						"Analytics Events"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/analytics/events/{event_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Events Delete"
					]
				}
			}
		},
		{
			"displayName": "Event Name",
			"name": "event_name",
			"required": true,
			"description": "The id of the event.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Events Delete"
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
						"Analytics"
					],
					"operation": [
						"Analytics Events Delete"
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
						"Analytics"
					],
					"operation": [
						"Analytics Events Delete"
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
						"Analytics"
					],
					"operation": [
						"Analytics Events Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/analytics/events/{event_name}/count_per_device",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Event Per Device Count"
					]
				}
			}
		},
		{
			"displayName": "Event Name",
			"name": "event_name",
			"required": true,
			"description": "The id of the event.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Event Per Device Count"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"required": true,
			"description": "Start date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Per Device Count"
					]
				}
			}
		},
		{
			"displayName": "End",
			"name": "end",
			"description": "Last date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Per Device Count"
					]
				}
			}
		},
		{
			"displayName": "Versions",
			"name": "versions",
			"description": "To select specific application versions",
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Per Device Count"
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Per Device Count"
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Per Device Count"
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Per Device Count"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/analytics/events/{event_name}/count_per_session",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Event Per Session Count"
					]
				}
			}
		},
		{
			"displayName": "Event Name",
			"name": "event_name",
			"required": true,
			"description": "The id of the event.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Event Per Session Count"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"required": true,
			"description": "Start date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Per Session Count"
					]
				}
			}
		},
		{
			"displayName": "End",
			"name": "end",
			"description": "Last date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Per Session Count"
					]
				}
			}
		},
		{
			"displayName": "Versions",
			"name": "versions",
			"description": "To select specific application versions",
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Per Session Count"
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Per Session Count"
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Per Session Count"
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Per Session Count"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/analytics/events/{event_name}/device_count",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Event Device Count"
					]
				}
			}
		},
		{
			"displayName": "Event Name",
			"name": "event_name",
			"required": true,
			"description": "The id of the event.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Event Device Count"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"required": true,
			"description": "Start date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Device Count"
					]
				}
			}
		},
		{
			"displayName": "End",
			"name": "end",
			"description": "Last date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Device Count"
					]
				}
			}
		},
		{
			"displayName": "Versions",
			"name": "versions",
			"description": "To select specific application versions",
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Device Count"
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Device Count"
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Device Count"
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Device Count"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/analytics/events/{event_name}/event_count",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Event Count"
					]
				}
			}
		},
		{
			"displayName": "Event Name",
			"name": "event_name",
			"required": true,
			"description": "The id of the event.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Event Count"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"required": true,
			"description": "Start date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Count"
					]
				}
			}
		},
		{
			"displayName": "End",
			"name": "end",
			"description": "Last date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Count"
					]
				}
			}
		},
		{
			"displayName": "Versions",
			"name": "versions",
			"description": "To select specific application versions",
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Count"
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Count"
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Count"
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Count"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/analytics/events/{event_name}/properties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Event Properties"
					]
				}
			}
		},
		{
			"displayName": "Event Name",
			"name": "event_name",
			"required": true,
			"description": "The id of the event.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Event Properties"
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Properties"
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Properties"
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Properties"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/analytics/events/{event_name}/properties/{event_property_name}/counts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Event Property Counts"
					]
				}
			}
		},
		{
			"displayName": "Event Name",
			"name": "event_name",
			"required": true,
			"description": "The id of the event.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Event Property Counts"
					]
				}
			}
		},
		{
			"displayName": "Event Property Name",
			"name": "event_property_name",
			"required": true,
			"description": "The id of the event property.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Event Property Counts"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"required": true,
			"description": "Start date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Property Counts"
					]
				}
			}
		},
		{
			"displayName": "End",
			"name": "end",
			"description": "Last date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Property Counts"
					]
				}
			}
		},
		{
			"displayName": "Versions",
			"name": "versions",
			"description": "To select specific application versions",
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Property Counts"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "The number of property values to return. Set to 0 in order to fetch all results available.",
			"default": 10,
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Property Counts"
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Property Counts"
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Property Counts"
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
						"Analytics"
					],
					"operation": [
						"Analytics Event Property Counts"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/analytics/generic_log_flow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Generic Log Flow"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"description": "Start date time in data in ISO 8601 date time format. It must be within the current day in the UTC timezone. The default value is the start time of the current day in UTC timezone.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Generic Log Flow"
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
						"Analytics"
					],
					"operation": [
						"Analytics Generic Log Flow"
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
						"Analytics"
					],
					"operation": [
						"Analytics Generic Log Flow"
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
						"Analytics"
					],
					"operation": [
						"Analytics Generic Log Flow"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/analytics/languages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Language Counts"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"required": true,
			"description": "Start date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Language Counts"
					]
				}
			}
		},
		{
			"displayName": "End",
			"name": "end",
			"description": "Last date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Language Counts"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "The maximum number of results to return. (0 will fetch all results)",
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
						"Analytics"
					],
					"operation": [
						"Analytics Language Counts"
					]
				}
			}
		},
		{
			"displayName": "Versions",
			"name": "versions",
			"description": "To select specific application versions",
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
						"Analytics"
					],
					"operation": [
						"Analytics Language Counts"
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
						"Analytics"
					],
					"operation": [
						"Analytics Language Counts"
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
						"Analytics"
					],
					"operation": [
						"Analytics Language Counts"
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
						"Analytics"
					],
					"operation": [
						"Analytics Language Counts"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/analytics/log_flow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Log Flow"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"description": "Start date time in data in ISO 8601 date time format. It must be within the current day in the UTC timezone. The default value is the start time of the current day in UTC timezone.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Log Flow"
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
						"Analytics"
					],
					"operation": [
						"Analytics Log Flow"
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
						"Analytics"
					],
					"operation": [
						"Analytics Log Flow"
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
						"Analytics"
					],
					"operation": [
						"Analytics Log Flow"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/analytics/models",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Model Counts"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"required": true,
			"description": "Start date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Model Counts"
					]
				}
			}
		},
		{
			"displayName": "End",
			"name": "end",
			"description": "Last date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Model Counts"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "The maximum number of results to return. (0 will fetch all results)",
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
						"Analytics"
					],
					"operation": [
						"Analytics Model Counts"
					]
				}
			}
		},
		{
			"displayName": "Versions",
			"name": "versions",
			"description": "To select specific application versions",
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
						"Analytics"
					],
					"operation": [
						"Analytics Model Counts"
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
						"Analytics"
					],
					"operation": [
						"Analytics Model Counts"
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
						"Analytics"
					],
					"operation": [
						"Analytics Model Counts"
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
						"Analytics"
					],
					"operation": [
						"Analytics Model Counts"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/analytics/oses",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Operating System Counts"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"required": true,
			"description": "Start date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Operating System Counts"
					]
				}
			}
		},
		{
			"displayName": "End",
			"name": "end",
			"description": "Last date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Operating System Counts"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "The maximum number of results to return. (0 will fetch all results)",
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
						"Analytics"
					],
					"operation": [
						"Analytics Operating System Counts"
					]
				}
			}
		},
		{
			"displayName": "Versions",
			"name": "versions",
			"description": "To select specific application versions",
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
						"Analytics"
					],
					"operation": [
						"Analytics Operating System Counts"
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
						"Analytics"
					],
					"operation": [
						"Analytics Operating System Counts"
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
						"Analytics"
					],
					"operation": [
						"Analytics Operating System Counts"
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
						"Analytics"
					],
					"operation": [
						"Analytics Operating System Counts"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/analytics/places",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Place Counts"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"required": true,
			"description": "Start date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Place Counts"
					]
				}
			}
		},
		{
			"displayName": "End",
			"name": "end",
			"description": "Last date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Place Counts"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "The maximum number of results to return. (0 will fetch all results)",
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
						"Analytics"
					],
					"operation": [
						"Analytics Place Counts"
					]
				}
			}
		},
		{
			"displayName": "Versions",
			"name": "versions",
			"description": "To select specific application versions",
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
						"Analytics"
					],
					"operation": [
						"Analytics Place Counts"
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
						"Analytics"
					],
					"operation": [
						"Analytics Place Counts"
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
						"Analytics"
					],
					"operation": [
						"Analytics Place Counts"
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
						"Analytics"
					],
					"operation": [
						"Analytics Place Counts"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/analytics/session_counts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Session Counts"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"required": true,
			"description": "Start date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Session Counts"
					]
				}
			}
		},
		{
			"displayName": "End",
			"name": "end",
			"description": "Last date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Session Counts"
					]
				}
			}
		},
		{
			"displayName": "Versions",
			"name": "versions",
			"description": "To select specific application versions",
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
						"Analytics"
					],
					"operation": [
						"Analytics Session Counts"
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
						"Analytics"
					],
					"operation": [
						"Analytics Session Counts"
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
						"Analytics"
					],
					"operation": [
						"Analytics Session Counts"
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
						"Analytics"
					],
					"operation": [
						"Analytics Session Counts"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/analytics/session_durations_distribution",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Session Durations Distribution"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"required": true,
			"description": "Start date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Session Durations Distribution"
					]
				}
			}
		},
		{
			"displayName": "End",
			"name": "end",
			"description": "Last date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Session Durations Distribution"
					]
				}
			}
		},
		{
			"displayName": "Versions",
			"name": "versions",
			"description": "To select specific application versions",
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
						"Analytics"
					],
					"operation": [
						"Analytics Session Durations Distribution"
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
						"Analytics"
					],
					"operation": [
						"Analytics Session Durations Distribution"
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
						"Analytics"
					],
					"operation": [
						"Analytics Session Durations Distribution"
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
						"Analytics"
					],
					"operation": [
						"Analytics Session Durations Distribution"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/analytics/sessions_per_device",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Per Device Counts"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"required": true,
			"description": "Start date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Per Device Counts"
					]
				}
			}
		},
		{
			"displayName": "End",
			"name": "end",
			"description": "Last date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Per Device Counts"
					]
				}
			}
		},
		{
			"displayName": "Versions",
			"name": "versions",
			"description": "To select specific application versions",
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
						"Analytics"
					],
					"operation": [
						"Analytics Per Device Counts"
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
						"Analytics"
					],
					"operation": [
						"Analytics Per Device Counts"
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
						"Analytics"
					],
					"operation": [
						"Analytics Per Device Counts"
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
						"Analytics"
					],
					"operation": [
						"Analytics Per Device Counts"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/analytics/versions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Analytics Versions"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"required": true,
			"description": "Start date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Versions"
					]
				}
			}
		},
		{
			"displayName": "End",
			"name": "end",
			"description": "Last date time in data in ISO 8601 date time format.",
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
						"Analytics"
					],
					"operation": [
						"Analytics Versions"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "%24top",
			"description": "The maximum number of results to return. (0 will fetch all results)",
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
						"Analytics"
					],
					"operation": [
						"Analytics Versions"
					]
				}
			}
		},
		{
			"displayName": "Versions",
			"name": "versions",
			"description": "To select specific application versions",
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
						"Analytics"
					],
					"operation": [
						"Analytics Versions"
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
						"Analytics"
					],
					"operation": [
						"Analytics Versions"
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
						"Analytics"
					],
					"operation": [
						"Analytics Versions"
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
						"Analytics"
					],
					"operation": [
						"Analytics Versions"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/crashes/{crash_id}/session_logs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Crashes List Session Logs"
					]
				}
			}
		},
		{
			"displayName": "Crash ID",
			"name": "crash_id",
			"required": true,
			"description": "The id of the a crash",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Crashes List Session Logs"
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
						"Analytics"
					],
					"operation": [
						"Crashes List Session Logs"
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
						"Analytics"
					],
					"operation": [
						"Crashes List Session Logs"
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
						"Analytics"
					],
					"operation": [
						"Crashes List Session Logs"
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
						"Analytics"
					],
					"operation": [
						"Crashes List Session Logs"
					]
				}
			}
		},
		{
			"displayName": "PUT /v0.1/apps/{owner_name}/{app_name}/devices/block_logs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"App Block Logs"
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
						"Analytics"
					],
					"operation": [
						"App Block Logs"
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
						"Analytics"
					],
					"operation": [
						"App Block Logs"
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
						"Analytics"
					],
					"operation": [
						"App Block Logs"
					]
				}
			}
		},
		{
			"displayName": "PUT /v0.1/apps/{owner_name}/{app_name}/devices/block_logs/{install_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Devices Block Logs"
					]
				}
			}
		},
		{
			"displayName": "Install ID",
			"name": "install_id",
			"required": true,
			"description": "The id of the device",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Analytics"
					],
					"operation": [
						"Devices Block Logs"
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
						"Analytics"
					],
					"operation": [
						"Devices Block Logs"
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
						"Analytics"
					],
					"operation": [
						"Devices Block Logs"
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
						"Analytics"
					],
					"operation": [
						"Devices Block Logs"
					]
				}
			}
		},
];
