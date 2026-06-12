import type { INodeProperties } from 'n8n-workflow';

export const buildDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					]
				}
			},
			"options": [
				{
					"name": "Builds List Branches",
					"value": "Builds List Branches",
					"action": "Builds List Branches",
					"description": "Returns the list of Git branches for this application",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/branches"
						}
					}
				},
				{
					"name": "Builds List By Branch",
					"value": "Builds List By Branch",
					"action": "Builds List By Branch",
					"description": "Returns the list of builds for the branch",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/branches/{{$parameter[\"branch\"]}}/builds"
						}
					}
				},
				{
					"name": "Builds Create",
					"value": "Builds Create",
					"action": "Builds Create",
					"description": "Create a build",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/branches/{{$parameter[\"branch\"]}}/builds"
						}
					}
				},
				{
					"name": "Branch Configurations Delete",
					"value": "Branch Configurations Delete",
					"action": "Branch Configurations Delete",
					"description": "Deletes the branch build configuration",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/branches/{{$parameter[\"branch\"]}}/config"
						}
					}
				},
				{
					"name": "Branch Configurations Get",
					"value": "Branch Configurations Get",
					"action": "Branch Configurations Get",
					"description": "Gets the branch configuration",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/branches/{{$parameter[\"branch\"]}}/config"
						}
					}
				},
				{
					"name": "Branch Configurations Create",
					"value": "Branch Configurations Create",
					"action": "Branch Configurations Create",
					"description": "Configures the branch for build",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/branches/{{$parameter[\"branch\"]}}/config"
						}
					}
				},
				{
					"name": "Branch Configurations Update",
					"value": "Branch Configurations Update",
					"action": "Branch Configurations Update",
					"description": "Reconfigures the branch for build",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/branches/{{$parameter[\"branch\"]}}/config"
						}
					}
				},
				{
					"name": "Build Configurations Get",
					"value": "Build Configurations Get",
					"action": "Build Configurations Get",
					"description": "Gets the build configuration in Azure pipeline YAML format",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/branches/{{$parameter[\"branch\"]}}/export_config"
						}
					}
				},
				{
					"name": "Builds List Toolset Projects",
					"value": "Builds List Toolset Projects",
					"action": "Builds List Toolset Projects",
					"description": "Returns the projects in the repository for the branch, for all toolsets",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/branches/{{$parameter[\"branch\"]}}/toolset_projects"
						}
					}
				},
				{
					"name": "Builds Get Status By App ID",
					"value": "Builds Get Status By App ID",
					"action": "Builds Get Status By App ID",
					"description": "Application specific build service status",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/build_service_status"
						}
					}
				},
				{
					"name": "Builds Get",
					"value": "Builds Get",
					"action": "Builds Get",
					"description": "Returns the build detail for the given build ID",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/builds/{{$parameter[\"build_id\"]}}"
						}
					}
				},
				{
					"name": "Builds Update",
					"value": "Builds Update",
					"action": "Builds Update",
					"description": "Cancels a build",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/builds/{{$parameter[\"build_id\"]}}"
						}
					}
				},
				{
					"name": "Builds Distribute",
					"value": "Builds Distribute",
					"action": "Builds Distribute",
					"description": "Distribute a build",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/builds/{{$parameter[\"build_id\"]}}/distribute"
						}
					}
				},
				{
					"name": "Builds Get Download Uri",
					"value": "Builds Get Download Uri",
					"action": "Builds Get Download Uri",
					"description": "Gets the download URI",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/builds/{{$parameter[\"build_id\"]}}/downloads/{{$parameter[\"download_type\"]}}"
						}
					}
				},
				{
					"name": "Builds Get Log",
					"value": "Builds Get Log",
					"action": "Builds Get Log",
					"description": "Get the build log",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/builds/{{$parameter[\"build_id\"]}}/logs"
						}
					}
				},
				{
					"name": "Commits List By Sha List",
					"value": "Commits List By Sha List",
					"action": "Commits List By Sha List",
					"description": "Returns commit information for a batch of shas",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/commits/batch"
						}
					}
				},
				{
					"name": "File Assets Create",
					"value": "File Assets Create",
					"action": "File Assets Create",
					"description": "Create a new asset to upload a file",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/file_asset"
						}
					}
				},
				{
					"name": "Repository Configurations Delete",
					"value": "Repository Configurations Delete",
					"action": "Repository Configurations Delete",
					"description": "Removes the configuration for the repository",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/repo_config"
						}
					}
				},
				{
					"name": "Repository Configurations List",
					"value": "Repository Configurations List",
					"action": "Repository Configurations List",
					"description": "Returns the repository build configuration status of the app",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/repo_config"
						}
					}
				},
				{
					"name": "Repository Configurations Create Or Update",
					"value": "Repository Configurations Create Or Update",
					"action": "Repository Configurations Create Or Update",
					"description": "Configures the repository for build",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/repo_config"
						}
					}
				},
				{
					"name": "Repositories List",
					"value": "Repositories List",
					"action": "Repositories List",
					"description": "Gets the repositories available from the source code host",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/source_hosts/{{$parameter[\"source_host\"]}}/repositories"
						}
					}
				},
				{
					"name": "Builds List Toolsets",
					"value": "Builds List Toolsets",
					"action": "Builds List Toolsets",
					"description": "Returns available toolsets for application",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/toolsets"
						}
					}
				},
				{
					"name": "Builds Webhook",
					"value": "Builds Webhook",
					"action": "Builds Webhook",
					"description": "Public webhook sink",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/public/hooks"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/branches",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds List Branches"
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
						"Build"
					],
					"operation": [
						"Builds List Branches"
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
						"Build"
					],
					"operation": [
						"Builds List Branches"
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
						"Build"
					],
					"operation": [
						"Builds List Branches"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/branches/{branch}/builds",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds List By Branch"
					]
				}
			}
		},
		{
			"displayName": "Branch",
			"name": "branch",
			"required": true,
			"description": "The branch name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds List By Branch"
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
						"Build"
					],
					"operation": [
						"Builds List By Branch"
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
						"Build"
					],
					"operation": [
						"Builds List By Branch"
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
						"Build"
					],
					"operation": [
						"Builds List By Branch"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/branches/{branch}/builds",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds Create"
					]
				}
			}
		},
		{
			"displayName": "Branch",
			"name": "branch",
			"required": true,
			"description": "The branch name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds Create"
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
						"Build"
					],
					"operation": [
						"Builds Create"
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
						"Build"
					],
					"operation": [
						"Builds Create"
					]
				}
			}
		},
		{
			"displayName": "Debug",
			"name": "debug",
			"type": "boolean",
			"default": true,
			"description": "Run build in debug mode",
			"routing": {
				"send": {
					"property": "debug",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds Create"
					]
				}
			}
		},
		{
			"displayName": "Source Version",
			"name": "sourceVersion",
			"type": "string",
			"default": "",
			"description": "Version to build which represents the full Git commit reference",
			"routing": {
				"send": {
					"property": "sourceVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds Create"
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
						"Build"
					],
					"operation": [
						"Builds Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/branches/{branch}/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Branch Configurations Delete"
					]
				}
			}
		},
		{
			"displayName": "Branch",
			"name": "branch",
			"required": true,
			"description": "The branch name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Branch Configurations Delete"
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
						"Build"
					],
					"operation": [
						"Branch Configurations Delete"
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
						"Build"
					],
					"operation": [
						"Branch Configurations Delete"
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
						"Build"
					],
					"operation": [
						"Branch Configurations Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/branches/{branch}/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Branch Configurations Get"
					]
				}
			}
		},
		{
			"displayName": "Branch",
			"name": "branch",
			"required": true,
			"description": "The branch name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Branch Configurations Get"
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
						"Build"
					],
					"operation": [
						"Branch Configurations Get"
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
						"Build"
					],
					"operation": [
						"Branch Configurations Get"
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
						"Build"
					],
					"operation": [
						"Branch Configurations Get"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/branches/{branch}/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Branch Configurations Create"
					]
				}
			}
		},
		{
			"displayName": "Branch",
			"name": "branch",
			"required": true,
			"description": "The branch name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Branch Configurations Create"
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
						"Build"
					],
					"operation": [
						"Branch Configurations Create"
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
						"Build"
					],
					"operation": [
						"Branch Configurations Create"
					]
				}
			}
		},
		{
			"displayName": "Artifact Versioning",
			"name": "artifactVersioning",
			"type": "json",
			"default": "{}",
			"description": "The versioning configuration for artifacts built for this branch",
			"routing": {
				"send": {
					"property": "artifactVersioning",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Branch Configurations Create"
					]
				}
			}
		},
		{
			"displayName": "Badge Is Enabled",
			"name": "badgeIsEnabled",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "badgeIsEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Branch Configurations Create"
					]
				}
			}
		},
		{
			"displayName": "Clone From Branch",
			"name": "cloneFromBranch",
			"type": "string",
			"default": "",
			"description": "A configured branch name to clone from. If provided, all other parameters will be ignored. Only supported in POST requests.",
			"routing": {
				"send": {
					"property": "cloneFromBranch",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Branch Configurations Create"
					]
				}
			}
		},
		{
			"displayName": "Signed",
			"name": "signed",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "signed",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Branch Configurations Create"
					]
				}
			}
		},
		{
			"displayName": "Tests Enabled",
			"name": "testsEnabled",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "testsEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Branch Configurations Create"
					]
				}
			}
		},
		{
			"displayName": "Toolsets",
			"name": "toolsets",
			"type": "string",
			"default": {
				"android": {
					"buildVariant": "release",
					"gradleWrapperPath": "android/gradlew",
					"module": "app",
					"runTests": true
				},
				"javascript": {},
				"xamarin": {},
				"xcode": {
					"appExtensionProvisioningProfileFiles": [
						{}
					]
				}
			},
			"description": "The branch build configuration for each toolset",
			"routing": {
				"send": {
					"property": "toolsets",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Branch Configurations Create"
					]
				}
			}
		},
		{
			"displayName": "Trigger",
			"name": "trigger",
			"type": "options",
			"default": "continous",
			"options": [
				{
					"name": "Continous",
					"value": "continous"
				},
				{
					"name": "Continuous",
					"value": "continuous"
				},
				{
					"name": "Manual",
					"value": "manual"
				}
			],
			"routing": {
				"send": {
					"property": "trigger",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Branch Configurations Create"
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
						"Build"
					],
					"operation": [
						"Branch Configurations Create"
					]
				}
			}
		},
		{
			"displayName": "PUT /v0.1/apps/{owner_name}/{app_name}/branches/{branch}/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Branch Configurations Update"
					]
				}
			}
		},
		{
			"displayName": "Branch",
			"name": "branch",
			"required": true,
			"description": "The branch name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Branch Configurations Update"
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
						"Build"
					],
					"operation": [
						"Branch Configurations Update"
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
						"Build"
					],
					"operation": [
						"Branch Configurations Update"
					]
				}
			}
		},
		{
			"displayName": "Artifact Versioning",
			"name": "artifactVersioning",
			"type": "json",
			"default": "{}",
			"description": "The versioning configuration for artifacts built for this branch",
			"routing": {
				"send": {
					"property": "artifactVersioning",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Branch Configurations Update"
					]
				}
			}
		},
		{
			"displayName": "Badge Is Enabled",
			"name": "badgeIsEnabled",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "badgeIsEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Branch Configurations Update"
					]
				}
			}
		},
		{
			"displayName": "Clone From Branch",
			"name": "cloneFromBranch",
			"type": "string",
			"default": "",
			"description": "A configured branch name to clone from. If provided, all other parameters will be ignored. Only supported in POST requests.",
			"routing": {
				"send": {
					"property": "cloneFromBranch",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Branch Configurations Update"
					]
				}
			}
		},
		{
			"displayName": "Signed",
			"name": "signed",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "signed",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Branch Configurations Update"
					]
				}
			}
		},
		{
			"displayName": "Tests Enabled",
			"name": "testsEnabled",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "testsEnabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Branch Configurations Update"
					]
				}
			}
		},
		{
			"displayName": "Toolsets",
			"name": "toolsets",
			"type": "string",
			"default": {
				"android": {
					"buildVariant": "release",
					"gradleWrapperPath": "android/gradlew",
					"module": "app",
					"runTests": true
				},
				"javascript": {},
				"xamarin": {},
				"xcode": {
					"appExtensionProvisioningProfileFiles": [
						{}
					]
				}
			},
			"description": "The branch build configuration for each toolset",
			"routing": {
				"send": {
					"property": "toolsets",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Branch Configurations Update"
					]
				}
			}
		},
		{
			"displayName": "Trigger",
			"name": "trigger",
			"type": "options",
			"default": "continous",
			"options": [
				{
					"name": "Continous",
					"value": "continous"
				},
				{
					"name": "Continuous",
					"value": "continuous"
				},
				{
					"name": "Manual",
					"value": "manual"
				}
			],
			"routing": {
				"send": {
					"property": "trigger",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Branch Configurations Update"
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
						"Build"
					],
					"operation": [
						"Branch Configurations Update"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/branches/{branch}/export_config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Build Configurations Get"
					]
				}
			}
		},
		{
			"displayName": "Branch",
			"name": "branch",
			"required": true,
			"description": "The branch name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Build Configurations Get"
					]
				}
			}
		},
		{
			"displayName": "Format",
			"name": "format",
			"description": "Configuration format",
			"default": "yaml",
			"type": "options",
			"options": [
				{
					"name": "Yaml",
					"value": "yaml"
				},
				{
					"name": "JSON",
					"value": "json"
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
						"Build"
					],
					"operation": [
						"Build Configurations Get"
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
						"Build"
					],
					"operation": [
						"Build Configurations Get"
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
						"Build"
					],
					"operation": [
						"Build Configurations Get"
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
						"Build"
					],
					"operation": [
						"Build Configurations Get"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/branches/{branch}/toolset_projects",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds List Toolset Projects"
					]
				}
			}
		},
		{
			"displayName": "Branch",
			"name": "branch",
			"required": true,
			"description": "The branch name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds List Toolset Projects"
					]
				}
			}
		},
		{
			"displayName": "Os",
			"name": "os",
			"required": true,
			"description": "The desired OS for the project scan; normally the same as the app OS",
			"default": "iOS",
			"type": "options",
			"options": [
				{
					"name": "I OS",
					"value": "iOS"
				},
				{
					"name": "Android",
					"value": "Android"
				},
				{
					"name": "Windows",
					"value": "Windows"
				},
				{
					"name": "Mac OS",
					"value": "macOS"
				}
			],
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
						"Build"
					],
					"operation": [
						"Builds List Toolset Projects"
					]
				}
			}
		},
		{
			"displayName": "Platform",
			"name": "platform",
			"required": true,
			"description": "The desired platform for the project scan",
			"default": "Objective-C-Swift",
			"type": "options",
			"options": [
				{
					"name": "Objective C Swift",
					"value": "Objective-C-Swift"
				},
				{
					"name": "React Native",
					"value": "React-Native"
				},
				{
					"name": "Xamarin",
					"value": "Xamarin"
				},
				{
					"name": "Java",
					"value": "Java"
				},
				{
					"name": "UWP",
					"value": "UWP"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "platform",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds List Toolset Projects"
					]
				}
			}
		},
		{
			"displayName": "Max Search Depth",
			"name": "maxSearchDepth",
			"description": "The depth of the repository to search for project files",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxSearchDepth",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds List Toolset Projects"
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
						"Build"
					],
					"operation": [
						"Builds List Toolset Projects"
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
						"Build"
					],
					"operation": [
						"Builds List Toolset Projects"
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
						"Build"
					],
					"operation": [
						"Builds List Toolset Projects"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/build_service_status",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds Get Status By App ID"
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
						"Build"
					],
					"operation": [
						"Builds Get Status By App ID"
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
						"Build"
					],
					"operation": [
						"Builds Get Status By App ID"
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
						"Build"
					],
					"operation": [
						"Builds Get Status By App ID"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/builds/{build_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds Get"
					]
				}
			}
		},
		{
			"displayName": "Build ID",
			"name": "build_id",
			"required": true,
			"description": "The build ID",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds Get"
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
						"Build"
					],
					"operation": [
						"Builds Get"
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
						"Build"
					],
					"operation": [
						"Builds Get"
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
						"Build"
					],
					"operation": [
						"Builds Get"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v0.1/apps/{owner_name}/{app_name}/builds/{build_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds Update"
					]
				}
			}
		},
		{
			"displayName": "Build ID",
			"name": "build_id",
			"required": true,
			"description": "The build ID",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds Update"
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
						"Build"
					],
					"operation": [
						"Builds Update"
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
						"Build"
					],
					"operation": [
						"Builds Update"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "cancelling",
			"description": "The build status; used to cancel builds",
			"options": [
				{
					"name": "Cancelling",
					"value": "cancelling"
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
						"Build"
					],
					"operation": [
						"Builds Update"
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
						"Build"
					],
					"operation": [
						"Builds Update"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/builds/{build_id}/distribute",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds Distribute"
					]
				}
			}
		},
		{
			"displayName": "Build ID",
			"name": "build_id",
			"required": true,
			"description": "The build ID",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds Distribute"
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
						"Build"
					],
					"operation": [
						"Builds Distribute"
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
						"Build"
					],
					"operation": [
						"Builds Distribute"
					]
				}
			}
		},
		{
			"displayName": "Destinations",
			"name": "destinations",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "Array of objects {id:string, type:string} with \"id\" being the distribution group ID, store ID, or tester email, and \"type\" being \"group\", \"store\", or \"tester\"",
			"routing": {
				"send": {
					"property": "destinations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds Distribute"
					]
				}
			}
		},
		{
			"displayName": "Mandatory Update",
			"name": "mandatoryUpdate",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "mandatoryUpdate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds Distribute"
					]
				}
			}
		},
		{
			"displayName": "Notify Testers",
			"name": "notifyTesters",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "notifyTesters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds Distribute"
					]
				}
			}
		},
		{
			"displayName": "Release Notes",
			"name": "releaseNotes",
			"type": "string",
			"default": "",
			"description": "The release notes",
			"routing": {
				"send": {
					"property": "releaseNotes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds Distribute"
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
						"Build"
					],
					"operation": [
						"Builds Distribute"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/builds/{build_id}/downloads/{download_type}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds Get Download Uri"
					]
				}
			}
		},
		{
			"displayName": "Build ID",
			"name": "build_id",
			"required": true,
			"description": "The build ID",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds Get Download Uri"
					]
				}
			}
		},
		{
			"displayName": "Download Type",
			"name": "download_type",
			"required": true,
			"description": "The download type",
			"default": "build",
			"type": "options",
			"options": [
				{
					"name": "Build",
					"value": "build"
				},
				{
					"name": "Symbols",
					"value": "symbols"
				},
				{
					"name": "Logs",
					"value": "logs"
				},
				{
					"name": "Mapping",
					"value": "mapping"
				},
				{
					"name": "Bundle",
					"value": "bundle"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds Get Download Uri"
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
						"Build"
					],
					"operation": [
						"Builds Get Download Uri"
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
						"Build"
					],
					"operation": [
						"Builds Get Download Uri"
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
						"Build"
					],
					"operation": [
						"Builds Get Download Uri"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/builds/{build_id}/logs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds Get Log"
					]
				}
			}
		},
		{
			"displayName": "Build ID",
			"name": "build_id",
			"required": true,
			"description": "The build ID",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds Get Log"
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
						"Build"
					],
					"operation": [
						"Builds Get Log"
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
						"Build"
					],
					"operation": [
						"Builds Get Log"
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
						"Build"
					],
					"operation": [
						"Builds Get Log"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/commits/batch",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Commits List By Sha List"
					]
				}
			}
		},
		{
			"displayName": "Hashes",
			"name": "hashes",
			"required": true,
			"description": "A collection of commit SHAs comma-delimited",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "hashes",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Commits List By Sha List"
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
						"Build"
					],
					"operation": [
						"Commits List By Sha List"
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
						"Build"
					],
					"operation": [
						"Commits List By Sha List"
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
						"Build"
					],
					"operation": [
						"Commits List By Sha List"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/file_asset",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"File Assets Create"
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
						"Build"
					],
					"operation": [
						"File Assets Create"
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
						"Build"
					],
					"operation": [
						"File Assets Create"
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
						"Build"
					],
					"operation": [
						"File Assets Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/repo_config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Repository Configurations Delete"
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
						"Build"
					],
					"operation": [
						"Repository Configurations Delete"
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
						"Build"
					],
					"operation": [
						"Repository Configurations Delete"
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
						"Build"
					],
					"operation": [
						"Repository Configurations Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/repo_config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Repository Configurations List"
					]
				}
			}
		},
		{
			"displayName": "Include Inactive",
			"name": "includeInactive",
			"description": "Include inactive configurations if none are active",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "includeInactive",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Repository Configurations List"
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
						"Build"
					],
					"operation": [
						"Repository Configurations List"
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
						"Build"
					],
					"operation": [
						"Repository Configurations List"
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
						"Build"
					],
					"operation": [
						"Repository Configurations List"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/repo_config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Repository Configurations Create Or Update"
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
						"Build"
					],
					"operation": [
						"Repository Configurations Create Or Update"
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
						"Build"
					],
					"operation": [
						"Repository Configurations Create Or Update"
					]
				}
			}
		},
		{
			"displayName": "Installation ID",
			"name": "installation_id",
			"type": "string",
			"default": "",
			"description": "The GitHub App Installation id. Required for repositories connected from GitHub App",
			"routing": {
				"send": {
					"property": "installation_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Repository Configurations Create Or Update"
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
						"Build"
					],
					"operation": [
						"Repository Configurations Create Or Update"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/source_hosts/{source_host}/repositories",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Repositories List"
					]
				}
			}
		},
		{
			"displayName": "Source Host",
			"name": "source_host",
			"required": true,
			"description": "The source host",
			"default": "github",
			"type": "options",
			"options": [
				{
					"name": "Github",
					"value": "github"
				},
				{
					"name": "Bitbucket",
					"value": "bitbucket"
				},
				{
					"name": "Vsts",
					"value": "vsts"
				},
				{
					"name": "Gitlab",
					"value": "gitlab"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Repositories List"
					]
				}
			}
		},
		{
			"displayName": "Vsts Account Name",
			"name": "vstsAccountName",
			"description": "Filter repositories only for specified account and project, \"vstsProjectId\" is required",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "vstsAccountName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Repositories List"
					]
				}
			}
		},
		{
			"displayName": "Vsts Project ID",
			"name": "vstsProjectId",
			"description": "Filter repositories only for specified account and project, \"vstsAccountName\" is required",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "vstsProjectId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Repositories List"
					]
				}
			}
		},
		{
			"displayName": "Service Connection ID",
			"name": "service_connection_id",
			"description": "The id of the service connection (private). Required for GitLab self-hosted repositories",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "service_connection_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Repositories List"
					]
				}
			}
		},
		{
			"displayName": "Form",
			"name": "form",
			"description": "The selected form of the object",
			"default": "lite",
			"type": "options",
			"options": [
				{
					"name": "Lite",
					"value": "lite"
				},
				{
					"name": "Full",
					"value": "full"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "form",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Repositories List"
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
						"Build"
					],
					"operation": [
						"Repositories List"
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
						"Build"
					],
					"operation": [
						"Repositories List"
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
						"Build"
					],
					"operation": [
						"Repositories List"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/toolsets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds List Toolsets"
					]
				}
			}
		},
		{
			"displayName": "Tools",
			"name": "tools",
			"description": "Toolset name",
			"default": "xamarin",
			"type": "options",
			"options": [
				{
					"name": "Xamarin",
					"value": "xamarin"
				},
				{
					"name": "Xcode",
					"value": "xcode"
				},
				{
					"name": "Node",
					"value": "node"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "tools",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds List Toolsets"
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
						"Build"
					],
					"operation": [
						"Builds List Toolsets"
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
						"Build"
					],
					"operation": [
						"Builds List Toolsets"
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
						"Build"
					],
					"operation": [
						"Builds List Toolsets"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/public/hooks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Build"
					],
					"operation": [
						"Builds Webhook"
					]
				}
			}
		},
];
