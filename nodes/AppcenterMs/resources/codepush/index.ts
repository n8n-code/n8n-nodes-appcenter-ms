import type { INodeProperties } from 'n8n-workflow';

export const codepushDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					]
				}
			},
			"options": [
				{
					"name": "Code Push Deployments List",
					"value": "Code Push Deployments List",
					"action": "Code Push Deployments List",
					"description": "Gets a list of CodePush deployments for the given app",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/deployments"
						}
					}
				},
				{
					"name": "Code Push Deployments Create",
					"value": "Code Push Deployments Create",
					"action": "Code Push Deployments Create",
					"description": "Creates a CodePush Deployment for the given app",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/deployments"
						}
					}
				},
				{
					"name": "Code Push Deployments Delete",
					"value": "Code Push Deployments Delete",
					"action": "Code Push Deployments Delete",
					"description": "Deletes a CodePush Deployment for the given app",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/deployments/{{$parameter[\"deployment_name\"]}}"
						}
					}
				},
				{
					"name": "Code Push Deployments Get",
					"value": "Code Push Deployments Get",
					"action": "Code Push Deployments Get",
					"description": "Gets a CodePush Deployment for the given app",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/deployments/{{$parameter[\"deployment_name\"]}}"
						}
					}
				},
				{
					"name": "Code Push Deployments Update",
					"value": "Code Push Deployments Update",
					"action": "Code Push Deployments Update",
					"description": "Modifies a CodePush Deployment for the given app",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/deployments/{{$parameter[\"deployment_name\"]}}"
						}
					}
				},
				{
					"name": "Code Push Deployment Metrics Get",
					"value": "Code Push Deployment Metrics Get",
					"action": "Code Push Deployment Metrics Get",
					"description": "Gets all releases metrics for specified Deployment",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/deployments/{{$parameter[\"deployment_name\"]}}/metrics"
						}
					}
				},
				{
					"name": "Code Push Deployments Promote",
					"value": "Code Push Deployments Promote",
					"action": "Code Push Deployments Promote",
					"description": "Promote one release (default latest one) from one deployment to another",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/deployments/{{$parameter[\"deployment_name\"]}}/promote_release/{{$parameter[\"promote_deployment_name\"]}}"
						}
					}
				},
				{
					"name": "Code Push Deployment Releases Delete",
					"value": "Code Push Deployment Releases Delete",
					"action": "Code Push Deployment Releases Delete",
					"description": "Clears a Deployment of releases",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/deployments/{{$parameter[\"deployment_name\"]}}/releases"
						}
					}
				},
				{
					"name": "Code Push Deployment Releases Get",
					"value": "Code Push Deployment Releases Get",
					"action": "Code Push Deployment Releases Get",
					"description": "Gets the history of releases on a Deployment",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/deployments/{{$parameter[\"deployment_name\"]}}/releases"
						}
					}
				},
				{
					"name": "Code Push Deployment Releases Create",
					"value": "Code Push Deployment Releases Create",
					"action": "Code Push Deployment Releases Create",
					"description": "Create a new CodePush release for the specified deployment",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/deployments/{{$parameter[\"deployment_name\"]}}/releases"
						}
					}
				},
				{
					"name": "Deployment Releases Update",
					"value": "Deployment Releases Update",
					"action": "Deployment Releases Update",
					"description": "Modifies a CodePush release metadata under the given Deployment",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/deployments/{{$parameter[\"deployment_name\"]}}/releases/{{$parameter[\"release_label\"]}}"
						}
					}
				},
				{
					"name": "Code Push Deployment Release Rollback",
					"value": "Code Push Deployment Release Rollback",
					"action": "Code Push Deployment Release Rollback",
					"description": "Rollback the latest or a specific release for an app deployment",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/deployments/{{$parameter[\"deployment_name\"]}}/rollback_release"
						}
					}
				},
				{
					"name": "Code Push Deployment Upload Create",
					"value": "Code Push Deployment Upload Create",
					"action": "Code Push Deployment Upload Create",
					"description": "Create a new CodePush release upload for the specified deployment",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/deployments/{{$parameter[\"deployment_name\"]}}/uploads"
						}
					}
				},
				{
					"name": "Legacy Code Push Acquisition Update Installs Status",
					"value": "Legacy Code Push Acquisition Update Installs Status",
					"action": "Legacy Code Push Acquisition Update Installs Status",
					"description": "Report deploy of specified release",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/legacy/reportStatus/deploy"
						}
					}
				},
				{
					"name": "Legacy Code Push Acquisition Update Download Status",
					"value": "Legacy Code Push Acquisition Update Download Status",
					"action": "Legacy Code Push Acquisition Update Download Status",
					"description": "Report download of specified release",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/legacy/reportStatus/download"
						}
					}
				},
				{
					"name": "Legacy Code Push Acquisition Update Check",
					"value": "Legacy Code Push Acquisition Update Check",
					"action": "Legacy Code Push Acquisition Update Check",
					"description": "Check for updates",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/legacy/updateCheck"
						}
					}
				},
				{
					"name": "Code Push Acquisition Update Deploy Status",
					"value": "Code Push Acquisition Update Deploy Status",
					"action": "Code Push Acquisition Update Deploy Status",
					"description": "Report Deployment status metric",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/public/codepush/report_status/deploy"
						}
					}
				},
				{
					"name": "Code Push Acquisition Update Download Status",
					"value": "Code Push Acquisition Update Download Status",
					"action": "Code Push Acquisition Update Download Status",
					"description": "Report download of specified release",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/public/codepush/report_status/download"
						}
					}
				},
				{
					"name": "Code Push Acquisition Get Acquisition Status",
					"value": "Code Push Acquisition Get Acquisition Status",
					"action": "Code Push Acquisition Get Acquisition Status",
					"description": "Returns the acquisition service status to the caller",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/public/codepush/status"
						}
					}
				},
				{
					"name": "Code Push Acquisition Update Check",
					"value": "Code Push Acquisition Update Check",
					"action": "Code Push Acquisition Update Check",
					"description": "Check for updates",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/public/codepush/update_check"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/deployments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployments List"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployments List"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployments List"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployments List"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/deployments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Create"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Create"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Create"
					]
				}
			}
		},
		{
			"displayName": "Key",
			"name": "key",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "key",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Create"
					]
				}
			}
		},
		{
			"displayName": "Latest Release",
			"name": "latest_release",
			"type": "string",
			"default": {},
			"routing": {
				"send": {
					"property": "latest_release",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Create"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/deployments/{deployment_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Delete"
					]
				}
			}
		},
		{
			"displayName": "Deployment Name",
			"name": "deployment_name",
			"required": true,
			"description": "deployment name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Delete"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Delete"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Delete"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/deployments/{deployment_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Get"
					]
				}
			}
		},
		{
			"displayName": "Deployment Name",
			"name": "deployment_name",
			"required": true,
			"description": "deployment name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Get"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Get"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Get"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Get"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v0.1/apps/{owner_name}/{app_name}/deployments/{deployment_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Update"
					]
				}
			}
		},
		{
			"displayName": "Deployment Name",
			"name": "deployment_name",
			"required": true,
			"description": "deployment name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Update"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Update"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Update"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Update"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/deployments/{deployment_name}/metrics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Metrics Get"
					]
				}
			}
		},
		{
			"displayName": "Deployment Name",
			"name": "deployment_name",
			"required": true,
			"description": "deployment name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Metrics Get"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Metrics Get"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Metrics Get"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Metrics Get"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/deployments/{deployment_name}/promote_release/{promote_deployment_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Promote"
					]
				}
			}
		},
		{
			"displayName": "Deployment Name",
			"name": "deployment_name",
			"required": true,
			"description": "deployment name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Promote"
					]
				}
			}
		},
		{
			"displayName": "Promote Deployment Name",
			"name": "promote_deployment_name",
			"required": true,
			"description": "deployment name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Promote"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Promote"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Promote"
					]
				}
			}
		},
		{
			"displayName": "Label",
			"name": "label",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "label",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Promote"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployments Promote"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/deployments/{deployment_name}/releases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Releases Delete"
					]
				}
			}
		},
		{
			"displayName": "Deployment Name",
			"name": "deployment_name",
			"required": true,
			"description": "deployment name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Releases Delete"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Releases Delete"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Releases Delete"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Releases Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/deployments/{deployment_name}/releases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Releases Get"
					]
				}
			}
		},
		{
			"displayName": "Deployment Name",
			"name": "deployment_name",
			"required": true,
			"description": "deployment name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Releases Get"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Releases Get"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Releases Get"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Releases Get"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/deployments/{deployment_name}/releases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Releases Create"
					]
				}
			}
		},
		{
			"displayName": "Deployment Name",
			"name": "deployment_name",
			"required": true,
			"description": "deployment name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Releases Create"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Releases Create"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Releases Create"
					]
				}
			}
		},
		{
			"displayName": "Deployment Name",
			"name": "deployment_name",
			"type": "string",
			"default": "",
			"description": "This specifies which deployment you want to release the update to. Default is Staging.",
			"routing": {
				"send": {
					"property": "deployment_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Releases Create"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "This provides an optional \"change log\" for the deployment.",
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Releases Create"
					]
				}
			}
		},
		{
			"displayName": "Disabled",
			"name": "disabled",
			"type": "boolean",
			"default": true,
			"description": "This specifies whether an update should be downloadable by end users or not.",
			"routing": {
				"send": {
					"property": "disabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Releases Create"
					]
				}
			}
		},
		{
			"displayName": "Mandatory",
			"name": "mandatory",
			"type": "boolean",
			"default": true,
			"description": "This specifies whether the update should be considered mandatory or not (e.g. it includes a critical security fix).",
			"routing": {
				"send": {
					"property": "mandatory",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Releases Create"
					]
				}
			}
		},
		{
			"displayName": "No Duplicate Release Error",
			"name": "no_duplicate_release_error",
			"type": "boolean",
			"default": true,
			"description": "This specifies that if the update is identical to the latest release on the deployment, the CLI should generate a warning instead of an error.",
			"routing": {
				"send": {
					"property": "no_duplicate_release_error",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Releases Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Release Upload",
			"name": "release_upload",
			"type": "string",
			"default": {},
			"description": "The upload metadata from the release initialization step.",
			"routing": {
				"send": {
					"property": "release_upload",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Releases Create"
					]
				}
			}
		},
		{
			"displayName": "Rollout",
			"name": "rollout",
			"type": "number",
			"default": 0,
			"description": "This specifies the percentage of users (as an integer between 1 and 100) that should be eligible to receive this update.",
			"routing": {
				"send": {
					"property": "rollout",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Releases Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target Binary Version",
			"name": "target_binary_version",
			"type": "string",
			"default": "",
			"description": "the binary version of the application",
			"routing": {
				"send": {
					"property": "target_binary_version",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Releases Create"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Releases Create"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v0.1/apps/{owner_name}/{app_name}/deployments/{deployment_name}/releases/{release_label}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Deployment Releases Update"
					]
				}
			}
		},
		{
			"displayName": "Deployment Name",
			"name": "deployment_name",
			"required": true,
			"description": "deployment name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Deployment Releases Update"
					]
				}
			}
		},
		{
			"displayName": "Release Label",
			"name": "release_label",
			"required": true,
			"description": "release label",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Deployment Releases Update"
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
						"Codepush"
					],
					"operation": [
						"Deployment Releases Update"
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
						"Codepush"
					],
					"operation": [
						"Deployment Releases Update"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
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
						"Codepush"
					],
					"operation": [
						"Deployment Releases Update"
					]
				}
			}
		},
		{
			"displayName": "Is Disabled",
			"name": "is_disabled",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "is_disabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Deployment Releases Update"
					]
				}
			}
		},
		{
			"displayName": "Is Mandatory",
			"name": "is_mandatory",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "is_mandatory",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Deployment Releases Update"
					]
				}
			}
		},
		{
			"displayName": "Rollout",
			"name": "rollout",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "rollout",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Deployment Releases Update"
					]
				}
			}
		},
		{
			"displayName": "Target Binary Range",
			"name": "target_binary_range",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "target_binary_range",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Deployment Releases Update"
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
						"Codepush"
					],
					"operation": [
						"Deployment Releases Update"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/deployments/{deployment_name}/rollback_release",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Release Rollback"
					]
				}
			}
		},
		{
			"displayName": "Deployment Name",
			"name": "deployment_name",
			"required": true,
			"description": "deployment name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Release Rollback"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Release Rollback"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Release Rollback"
					]
				}
			}
		},
		{
			"displayName": "Label",
			"name": "label",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "label",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Release Rollback"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Release Rollback"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/deployments/{deployment_name}/uploads",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Upload Create"
					]
				}
			}
		},
		{
			"displayName": "Deployment Name",
			"name": "deployment_name",
			"required": true,
			"description": "deployment name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Upload Create"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Upload Create"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Upload Create"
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
						"Codepush"
					],
					"operation": [
						"Code Push Deployment Upload Create"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/legacy/reportStatus/deploy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Legacy Code Push Acquisition Update Installs Status"
					]
				}
			}
		},
		{
			"displayName": "App Version",
			"name": "appVersion",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "appVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Legacy Code Push Acquisition Update Installs Status"
					]
				}
			}
		},
		{
			"displayName": "Client Unique ID",
			"name": "clientUniqueId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "clientUniqueId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Legacy Code Push Acquisition Update Installs Status"
					]
				}
			}
		},
		{
			"displayName": "Deployment Key",
			"name": "deploymentKey",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "deploymentKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Legacy Code Push Acquisition Update Installs Status"
					]
				}
			}
		},
		{
			"displayName": "Label",
			"name": "label",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "label",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Legacy Code Push Acquisition Update Installs Status"
					]
				}
			}
		},
		{
			"displayName": "Previous Deployment Key",
			"name": "previousDeploymentKey",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "previousDeploymentKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Legacy Code Push Acquisition Update Installs Status"
					]
				}
			}
		},
		{
			"displayName": "Previous Label Or App Version",
			"name": "previousLabelOrAppVersion",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "previousLabelOrAppVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Legacy Code Push Acquisition Update Installs Status"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "string",
			"default": "",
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
						"Codepush"
					],
					"operation": [
						"Legacy Code Push Acquisition Update Installs Status"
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
						"Codepush"
					],
					"operation": [
						"Legacy Code Push Acquisition Update Installs Status"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/legacy/reportStatus/download",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Legacy Code Push Acquisition Update Download Status"
					]
				}
			}
		},
		{
			"displayName": "App Version",
			"name": "appVersion",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "appVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Legacy Code Push Acquisition Update Download Status"
					]
				}
			}
		},
		{
			"displayName": "Client Unique ID",
			"name": "clientUniqueId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "clientUniqueId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Legacy Code Push Acquisition Update Download Status"
					]
				}
			}
		},
		{
			"displayName": "Deployment Key",
			"name": "deploymentKey",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "deploymentKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Legacy Code Push Acquisition Update Download Status"
					]
				}
			}
		},
		{
			"displayName": "Label",
			"name": "label",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "label",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Legacy Code Push Acquisition Update Download Status"
					]
				}
			}
		},
		{
			"displayName": "Previous Deployment Key",
			"name": "previousDeploymentKey",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "previousDeploymentKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Legacy Code Push Acquisition Update Download Status"
					]
				}
			}
		},
		{
			"displayName": "Previous Label Or App Version",
			"name": "previousLabelOrAppVersion",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "previousLabelOrAppVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Legacy Code Push Acquisition Update Download Status"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "string",
			"default": "",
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
						"Codepush"
					],
					"operation": [
						"Legacy Code Push Acquisition Update Download Status"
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
						"Codepush"
					],
					"operation": [
						"Legacy Code Push Acquisition Update Download Status"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/legacy/updateCheck",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Legacy Code Push Acquisition Update Check"
					]
				}
			}
		},
		{
			"displayName": "Deployment Key",
			"name": "deploymentKey",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "deploymentKey",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Legacy Code Push Acquisition Update Check"
					]
				}
			}
		},
		{
			"displayName": "App Version",
			"name": "appVersion",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "appVersion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Legacy Code Push Acquisition Update Check"
					]
				}
			}
		},
		{
			"displayName": "Package Hash",
			"name": "packageHash",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "packageHash",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Legacy Code Push Acquisition Update Check"
					]
				}
			}
		},
		{
			"displayName": "Label",
			"name": "label",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "label",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Legacy Code Push Acquisition Update Check"
					]
				}
			}
		},
		{
			"displayName": "Client Unique ID",
			"name": "clientUniqueId",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "clientUniqueId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Legacy Code Push Acquisition Update Check"
					]
				}
			}
		},
		{
			"displayName": "Is Companion",
			"name": "isCompanion",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "isCompanion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Legacy Code Push Acquisition Update Check"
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
						"Codepush"
					],
					"operation": [
						"Legacy Code Push Acquisition Update Check"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/public/codepush/report_status/deploy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Acquisition Update Deploy Status"
					]
				}
			}
		},
		{
			"displayName": "App Version",
			"name": "app_version",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "app_version",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Acquisition Update Deploy Status"
					]
				}
			}
		},
		{
			"displayName": "Client Unique ID",
			"name": "client_unique_id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "client_unique_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Acquisition Update Deploy Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Deployment Key",
			"name": "deployment_key",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "deployment_key",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Acquisition Update Deploy Status"
					]
				}
			}
		},
		{
			"displayName": "Label",
			"name": "label",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "label",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Acquisition Update Deploy Status"
					]
				}
			}
		},
		{
			"displayName": "Previous Deployment Key",
			"name": "previous_deployment_key",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "previous_deployment_key",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Acquisition Update Deploy Status"
					]
				}
			}
		},
		{
			"displayName": "Previous Label Or App Version",
			"name": "previous_label_or_app_version",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "previous_label_or_app_version",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Acquisition Update Deploy Status"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "string",
			"default": "",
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
						"Codepush"
					],
					"operation": [
						"Code Push Acquisition Update Deploy Status"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/public/codepush/report_status/download",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Acquisition Update Download Status"
					]
				}
			}
		},
		{
			"displayName": "App Version",
			"name": "app_version",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "app_version",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Acquisition Update Download Status"
					]
				}
			}
		},
		{
			"displayName": "Client Unique ID",
			"name": "client_unique_id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "client_unique_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Acquisition Update Download Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Deployment Key",
			"name": "deployment_key",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "deployment_key",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Acquisition Update Download Status"
					]
				}
			}
		},
		{
			"displayName": "Label",
			"name": "label",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "label",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Acquisition Update Download Status"
					]
				}
			}
		},
		{
			"displayName": "Previous Deployment Key",
			"name": "previous_deployment_key",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "previous_deployment_key",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Acquisition Update Download Status"
					]
				}
			}
		},
		{
			"displayName": "Previous Label Or App Version",
			"name": "previous_label_or_app_version",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "previous_label_or_app_version",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Acquisition Update Download Status"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "string",
			"default": "",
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
						"Codepush"
					],
					"operation": [
						"Code Push Acquisition Update Download Status"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/public/codepush/status",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Acquisition Get Acquisition Status"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/public/codepush/update_check",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Acquisition Update Check"
					]
				}
			}
		},
		{
			"displayName": "Deployment Key",
			"name": "deployment_key",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "deployment_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Acquisition Update Check"
					]
				}
			}
		},
		{
			"displayName": "App Version",
			"name": "app_version",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "app_version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Acquisition Update Check"
					]
				}
			}
		},
		{
			"displayName": "Package Hash",
			"name": "package_hash",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "package_hash",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Acquisition Update Check"
					]
				}
			}
		},
		{
			"displayName": "Label",
			"name": "label",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "label",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Acquisition Update Check"
					]
				}
			}
		},
		{
			"displayName": "Client Unique ID",
			"name": "client_unique_id",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "client_unique_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Acquisition Update Check"
					]
				}
			}
		},
		{
			"displayName": "Is Companion",
			"name": "is_companion",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "is_companion",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Acquisition Update Check"
					]
				}
			}
		},
		{
			"displayName": "Previous Label Or App Version",
			"name": "previous_label_or_app_version",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "previous_label_or_app_version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Acquisition Update Check"
					]
				}
			}
		},
		{
			"displayName": "Previous Deployment Key",
			"name": "previous_deployment_key",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "previous_deployment_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Codepush"
					],
					"operation": [
						"Code Push Acquisition Update Check"
					]
				}
			}
		},
];
