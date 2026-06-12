import type { INodeProperties } from 'n8n-workflow';

export const testDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					]
				}
			},
			"options": [
				{
					"name": "Test Gdpr Export Accounts",
					"value": "Test Gdpr Export Accounts",
					"action": "Test Gdpr Export Accounts",
					"description": "Lists all the endpoints available for Test accounts data",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/account/test/export"
						}
					}
				},
				{
					"name": "Test Gdpr Export Account",
					"value": "Test Gdpr Export Account",
					"action": "Test Gdpr Export Account",
					"description": "Lists account data",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/account/test/export/accounts"
						}
					}
				},
				{
					"name": "Test Gdpr Export Feature Flag",
					"value": "Test Gdpr Export Feature Flag",
					"action": "Test Gdpr Export Feature Flag",
					"description": "Lists feature flag data",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/account/test/export/featureFlags"
						}
					}
				},
				{
					"name": "Test Get Device Configurations",
					"value": "Test Get Device Configurations",
					"action": "Test Get Device Configurations",
					"description": "Returns a list of available devices",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/device_configurations"
						}
					}
				},
				{
					"name": "Test Create Device Selection",
					"value": "Test Create Device Selection",
					"action": "Test Create Device Selection",
					"description": "Creates a short ID for a list of devices",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/device_selection"
						}
					}
				},
				{
					"name": "Test List Device Sets Of Owner",
					"value": "Test List Device Sets Of Owner",
					"action": "Test List Device Sets Of Owner",
					"description": "Lists device sets belonging to the owner",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/owner/device_sets"
						}
					}
				},
				{
					"name": "Test Create Device Set Of Owner",
					"value": "Test Create Device Set Of Owner",
					"action": "Test Create Device Set Of Owner",
					"description": "Creates a device set belonging to the owner",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/owner/device_sets"
						}
					}
				},
				{
					"name": "Test Delete Device Set Of Owner",
					"value": "Test Delete Device Set Of Owner",
					"action": "Test Delete Device Set Of Owner",
					"description": "Deletes a device set belonging to the owner",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/owner/device_sets/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Test Get Device Set Of Owner",
					"value": "Test Get Device Set Of Owner",
					"action": "Test Get Device Set Of Owner",
					"description": "Gets a device set belonging to the owner",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/owner/device_sets/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Test Update Device Set Of Owner",
					"value": "Test Update Device Set Of Owner",
					"action": "Test Update Device Set Of Owner",
					"description": "Updates a device set belonging to the owner",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/owner/device_sets/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Test Get Subscriptions",
					"value": "Test Get Subscriptions",
					"action": "Test Get Subscriptions",
					"description": "Get information about the currently active subscriptions, if any",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/subscriptions"
						}
					}
				},
				{
					"name": "Test Create Subscription",
					"value": "Test Create Subscription",
					"action": "Test Create Subscription",
					"description": "Accept a free trial subscription",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/subscriptions"
						}
					}
				},
				{
					"name": "Test Gdpr Export Apps",
					"value": "Test Gdpr Export Apps",
					"action": "Test Gdpr Export Apps",
					"description": "Lists all the endpoints available for Test apps data",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/test/export"
						}
					}
				},
				{
					"name": "Test Gdpr Export App",
					"value": "Test Gdpr Export App",
					"action": "Test Gdpr Export App",
					"description": "Lists app data",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/test/export/apps"
						}
					}
				},
				{
					"name": "Test Gdpr Export File Set File",
					"value": "Test Gdpr Export File Set File",
					"action": "Test Gdpr Export File Set File",
					"description": "Lists file set file data",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/test/export/fileSetFiles"
						}
					}
				},
				{
					"name": "Test Gdpr Export Hash File",
					"value": "Test Gdpr Export Hash File",
					"action": "Test Gdpr Export Hash File",
					"description": "Lists hash file data",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/test/export/hashFiles"
						}
					}
				},
				{
					"name": "Test Gdpr Export Pipeline Test",
					"value": "Test Gdpr Export Pipeline Test",
					"action": "Test Gdpr Export Pipeline Test",
					"description": "Lists pipeline test data",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/test/export/pipelineTests"
						}
					}
				},
				{
					"name": "Test Gdpr Export Test Run",
					"value": "Test Gdpr Export Test Run",
					"action": "Test Gdpr Export Test Run",
					"description": "Lists test run data",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/test/export/testRuns"
						}
					}
				},
				{
					"name": "Test Get Test Runs",
					"value": "Test Get Test Runs",
					"action": "Test Get Test Runs",
					"description": "Returns a list of test runs",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/test_runs"
						}
					}
				},
				{
					"name": "Test Create Test Run",
					"value": "Test Create Test Run",
					"action": "Test Create Test Run",
					"description": "Creates a new test run",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/test_runs"
						}
					}
				},
				{
					"name": "Test Archive Test Run",
					"value": "Test Archive Test Run",
					"action": "Test Archive Test Run",
					"description": "Logically deletes a test run",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/test_runs/{{$parameter[\"test_run_id\"]}}"
						}
					}
				},
				{
					"name": "Test Get Test Run",
					"value": "Test Get Test Run",
					"action": "Test Get Test Run",
					"description": "Returns a single test runs",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/test_runs/{{$parameter[\"test_run_id\"]}}"
						}
					}
				},
				{
					"name": "Test Start Uploading File",
					"value": "Test Start Uploading File",
					"action": "Test Start Uploading File",
					"description": "Uploads file for a test run",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/test_runs/{{$parameter[\"test_run_id\"]}}/files"
						}
					}
				},
				{
					"name": "Test Upload Hash",
					"value": "Test Upload Hash",
					"action": "Test Upload Hash",
					"description": "Adds file with the given hash to a test run",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/test_runs/{{$parameter[\"test_run_id\"]}}/hashes"
						}
					}
				},
				{
					"name": "Test Upload Hashes Batch",
					"value": "Test Upload Hashes Batch",
					"action": "Test Upload Hashes Batch",
					"description": "Adds file with the given hash to a test run",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/test_runs/{{$parameter[\"test_run_id\"]}}/hashes/batch"
						}
					}
				},
				{
					"name": "Test Get Test Report",
					"value": "Test Get Test Report",
					"action": "Test Get Test Report",
					"description": "Returns a single test report",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/test_runs/{{$parameter[\"test_run_id\"]}}/report"
						}
					}
				},
				{
					"name": "Test Start Test Run",
					"value": "Test Start Test Run",
					"action": "Test Start Test Run",
					"description": "Starts test run",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/test_runs/{{$parameter[\"test_run_id\"]}}/start"
						}
					}
				},
				{
					"name": "Test Get Test Run State",
					"value": "Test Get Test Run State",
					"action": "Test Get Test Run State",
					"description": "Gets state of the test run",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/test_runs/{{$parameter[\"test_run_id\"]}}/state"
						}
					}
				},
				{
					"name": "Test Stop Test Run",
					"value": "Test Stop Test Run",
					"action": "Test Stop Test Run",
					"description": "Stop a test run execution",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/test_runs/{{$parameter[\"test_run_id\"]}}/stop"
						}
					}
				},
				{
					"name": "Test Get All Test Series",
					"value": "Test Get All Test Series",
					"action": "Test Get All Test Series",
					"description": "Returns list of all test series for an application",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/test_series"
						}
					}
				},
				{
					"name": "Test Create Test Series",
					"value": "Test Create Test Series",
					"action": "Test Create Test Series",
					"description": "Creates new test series for an application",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/test_series"
						}
					}
				},
				{
					"name": "Test Delete Test Series",
					"value": "Test Delete Test Series",
					"action": "Test Delete Test Series",
					"description": "Deletes a single test series",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/test_series/{{$parameter[\"test_series_slug\"]}}"
						}
					}
				},
				{
					"name": "Test Patch Test Series",
					"value": "Test Patch Test Series",
					"action": "Test Patch Test Series",
					"description": "Updates name and slug of a test series",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/test_series/{{$parameter[\"test_series_slug\"]}}"
						}
					}
				},
				{
					"name": "Test Get All Test Runs For Series",
					"value": "Test Get All Test Runs For Series",
					"action": "Test Get All Test Runs For Series",
					"description": "Returns list of all test runs for a given test series",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/test_series/{{$parameter[\"test_series_slug\"]}}/test_runs"
						}
					}
				},
				{
					"name": "Test List Device Sets Of User",
					"value": "Test List Device Sets Of User",
					"action": "Test List Device Sets Of User",
					"description": "Lists device sets belonging to the user",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/user/device_sets"
						}
					}
				},
				{
					"name": "Test Create Device Set Of User",
					"value": "Test Create Device Set Of User",
					"action": "Test Create Device Set Of User",
					"description": "Creates a device set belonging to the user",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/user/device_sets"
						}
					}
				},
				{
					"name": "Test Delete Device Set Of User",
					"value": "Test Delete Device Set Of User",
					"action": "Test Delete Device Set Of User",
					"description": "Deletes a device set belonging to the user",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/user/device_sets/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Test Get Device Set Of User",
					"value": "Test Get Device Set Of User",
					"action": "Test Get Device Set Of User",
					"description": "Gets a device set belonging to the user",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/user/device_sets/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Test Update Device Set Of User",
					"value": "Test Update Device Set Of User",
					"action": "Test Update Device Set Of User",
					"description": "Updates a device set belonging to the user",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/user/device_sets/{{$parameter[\"id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v0.1/account/test/export",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Gdpr Export Accounts"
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
						"Test"
					],
					"operation": [
						"Test Gdpr Export Accounts"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/account/test/export/accounts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Gdpr Export Account"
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
						"Test"
					],
					"operation": [
						"Test Gdpr Export Account"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/account/test/export/featureFlags",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Gdpr Export Feature Flag"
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
						"Test"
					],
					"operation": [
						"Test Gdpr Export Feature Flag"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/device_configurations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Get Device Configurations"
					]
				}
			}
		},
		{
			"displayName": "App Upload ID",
			"name": "app_upload_id",
			"description": "The ID of the test run",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "app_upload_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Get Device Configurations"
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
						"Test"
					],
					"operation": [
						"Test Get Device Configurations"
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
						"Test"
					],
					"operation": [
						"Test Get Device Configurations"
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
						"Test"
					],
					"operation": [
						"Test Get Device Configurations"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/device_selection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Create Device Selection"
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
						"Test"
					],
					"operation": [
						"Test Create Device Selection"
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
						"Test"
					],
					"operation": [
						"Test Create Device Selection"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Devices",
			"name": "devices",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "devices",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Create Device Selection"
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
						"Test"
					],
					"operation": [
						"Test Create Device Selection"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/owner/device_sets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test List Device Sets Of Owner"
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
						"Test"
					],
					"operation": [
						"Test List Device Sets Of Owner"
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
						"Test"
					],
					"operation": [
						"Test List Device Sets Of Owner"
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
						"Test"
					],
					"operation": [
						"Test List Device Sets Of Owner"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/owner/device_sets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Create Device Set Of Owner"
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
						"Test"
					],
					"operation": [
						"Test Create Device Set Of Owner"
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
						"Test"
					],
					"operation": [
						"Test Create Device Set Of Owner"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Devices",
			"name": "devices",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "List of device IDs",
			"routing": {
				"send": {
					"property": "devices",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Create Device Set Of Owner"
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
			"description": "The name of the device set",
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
						"Test"
					],
					"operation": [
						"Test Create Device Set Of Owner"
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
						"Test"
					],
					"operation": [
						"Test Create Device Set Of Owner"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/owner/device_sets/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Delete Device Set Of Owner"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The UUID of the device set",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Delete Device Set Of Owner"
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
						"Test"
					],
					"operation": [
						"Test Delete Device Set Of Owner"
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
						"Test"
					],
					"operation": [
						"Test Delete Device Set Of Owner"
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
						"Test"
					],
					"operation": [
						"Test Delete Device Set Of Owner"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/owner/device_sets/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Get Device Set Of Owner"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The UUID of the device set",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Get Device Set Of Owner"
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
						"Test"
					],
					"operation": [
						"Test Get Device Set Of Owner"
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
						"Test"
					],
					"operation": [
						"Test Get Device Set Of Owner"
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
						"Test"
					],
					"operation": [
						"Test Get Device Set Of Owner"
					]
				}
			}
		},
		{
			"displayName": "PUT /v0.1/apps/{owner_name}/{app_name}/owner/device_sets/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Update Device Set Of Owner"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The UUID of the device set",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Update Device Set Of Owner"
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
						"Test"
					],
					"operation": [
						"Test Update Device Set Of Owner"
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
						"Test"
					],
					"operation": [
						"Test Update Device Set Of Owner"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Devices",
			"name": "devices",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "List of device IDs",
			"routing": {
				"send": {
					"property": "devices",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Update Device Set Of Owner"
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
			"description": "The name of the device set",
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
						"Test"
					],
					"operation": [
						"Test Update Device Set Of Owner"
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
						"Test"
					],
					"operation": [
						"Test Update Device Set Of Owner"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/subscriptions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Get Subscriptions"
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
						"Test"
					],
					"operation": [
						"Test Get Subscriptions"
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
						"Test"
					],
					"operation": [
						"Test Get Subscriptions"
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
						"Test"
					],
					"operation": [
						"Test Get Subscriptions"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/subscriptions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Create Subscription"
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
						"Test"
					],
					"operation": [
						"Test Create Subscription"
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
						"Test"
					],
					"operation": [
						"Test Create Subscription"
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
						"Test"
					],
					"operation": [
						"Test Create Subscription"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/test/export",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Gdpr Export Apps"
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
						"Test"
					],
					"operation": [
						"Test Gdpr Export Apps"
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
						"Test"
					],
					"operation": [
						"Test Gdpr Export Apps"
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
						"Test"
					],
					"operation": [
						"Test Gdpr Export Apps"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/test/export/apps",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Gdpr Export App"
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
						"Test"
					],
					"operation": [
						"Test Gdpr Export App"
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
						"Test"
					],
					"operation": [
						"Test Gdpr Export App"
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
						"Test"
					],
					"operation": [
						"Test Gdpr Export App"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/test/export/fileSetFiles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Gdpr Export File Set File"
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
						"Test"
					],
					"operation": [
						"Test Gdpr Export File Set File"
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
						"Test"
					],
					"operation": [
						"Test Gdpr Export File Set File"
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
						"Test"
					],
					"operation": [
						"Test Gdpr Export File Set File"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/test/export/hashFiles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Gdpr Export Hash File"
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
						"Test"
					],
					"operation": [
						"Test Gdpr Export Hash File"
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
						"Test"
					],
					"operation": [
						"Test Gdpr Export Hash File"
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
						"Test"
					],
					"operation": [
						"Test Gdpr Export Hash File"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/test/export/pipelineTests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Gdpr Export Pipeline Test"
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
						"Test"
					],
					"operation": [
						"Test Gdpr Export Pipeline Test"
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
						"Test"
					],
					"operation": [
						"Test Gdpr Export Pipeline Test"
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
						"Test"
					],
					"operation": [
						"Test Gdpr Export Pipeline Test"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/test/export/testRuns",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Gdpr Export Test Run"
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
						"Test"
					],
					"operation": [
						"Test Gdpr Export Test Run"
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
						"Test"
					],
					"operation": [
						"Test Gdpr Export Test Run"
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
						"Test"
					],
					"operation": [
						"Test Gdpr Export Test Run"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/test_runs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Get Test Runs"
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
						"Test"
					],
					"operation": [
						"Test Get Test Runs"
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
						"Test"
					],
					"operation": [
						"Test Get Test Runs"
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
						"Test"
					],
					"operation": [
						"Test Get Test Runs"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/test_runs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Create Test Run"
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
						"Test"
					],
					"operation": [
						"Test Create Test Run"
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
						"Test"
					],
					"operation": [
						"Test Create Test Run"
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
						"Test"
					],
					"operation": [
						"Test Create Test Run"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/test_runs/{test_run_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Archive Test Run"
					]
				}
			}
		},
		{
			"displayName": "Test Run ID",
			"name": "test_run_id",
			"required": true,
			"description": "The ID of the test run",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Archive Test Run"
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
						"Test"
					],
					"operation": [
						"Test Archive Test Run"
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
						"Test"
					],
					"operation": [
						"Test Archive Test Run"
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
						"Test"
					],
					"operation": [
						"Test Archive Test Run"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/test_runs/{test_run_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Get Test Run"
					]
				}
			}
		},
		{
			"displayName": "Test Run ID",
			"name": "test_run_id",
			"required": true,
			"description": "The ID of the test run",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Get Test Run"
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
						"Test"
					],
					"operation": [
						"Test Get Test Run"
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
						"Test"
					],
					"operation": [
						"Test Get Test Run"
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
						"Test"
					],
					"operation": [
						"Test Get Test Run"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/test_runs/{test_run_id}/files",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Start Uploading File"
					]
				}
			}
		},
		{
			"displayName": "Test Run ID",
			"name": "test_run_id",
			"required": true,
			"description": "The ID of the test run",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Start Uploading File"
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
						"Test"
					],
					"operation": [
						"Test Start Uploading File"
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
						"Test"
					],
					"operation": [
						"Test Start Uploading File"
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
						"Test"
					],
					"operation": [
						"Test Start Uploading File"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/test_runs/{test_run_id}/hashes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Upload Hash"
					]
				}
			}
		},
		{
			"displayName": "Test Run ID",
			"name": "test_run_id",
			"required": true,
			"description": "The ID of the test run",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Upload Hash"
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
						"Test"
					],
					"operation": [
						"Test Upload Hash"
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
						"Test"
					],
					"operation": [
						"Test Upload Hash"
					]
				}
			}
		},
		{
			"displayName": "Byte Range",
			"name": "byte_range",
			"type": "string",
			"default": "",
			"description": "Range of bytes required to verify ownership of the file",
			"routing": {
				"send": {
					"property": "byte_range",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Upload Hash"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Checksum",
			"name": "checksum",
			"type": "string",
			"default": "",
			"description": "SHA256 hash of the file",
			"routing": {
				"send": {
					"property": "checksum",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Upload Hash"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "File Type",
			"name": "file_type",
			"type": "options",
			"default": "dsym-file",
			"description": "Type of the file",
			"options": [
				{
					"name": "Dsym File",
					"value": "dsym-file"
				},
				{
					"name": "App File",
					"value": "app-file"
				},
				{
					"name": "Test File",
					"value": "test-file"
				}
			],
			"routing": {
				"send": {
					"property": "file_type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Upload Hash"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Relative Path",
			"name": "relative_path",
			"type": "string",
			"default": "",
			"description": "Relative path of the file",
			"routing": {
				"send": {
					"property": "relative_path",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Upload Hash"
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
						"Test"
					],
					"operation": [
						"Test Upload Hash"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/test_runs/{test_run_id}/hashes/batch",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Upload Hashes Batch"
					]
				}
			}
		},
		{
			"displayName": "Test Run ID",
			"name": "test_run_id",
			"required": true,
			"description": "The ID of the test run",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Upload Hashes Batch"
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
						"Test"
					],
					"operation": [
						"Test Upload Hashes Batch"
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
						"Test"
					],
					"operation": [
						"Test Upload Hashes Batch"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "json",
			"default": "{}",
			"description": "Hash, type, path and byte range of a file that is required in test run",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Upload Hashes Batch"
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
						"Test"
					],
					"operation": [
						"Test Upload Hashes Batch"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/test_runs/{test_run_id}/report",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Get Test Report"
					]
				}
			}
		},
		{
			"displayName": "Test Run ID",
			"name": "test_run_id",
			"required": true,
			"description": "The ID of the test run",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Get Test Report"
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
						"Test"
					],
					"operation": [
						"Test Get Test Report"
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
						"Test"
					],
					"operation": [
						"Test Get Test Report"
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
						"Test"
					],
					"operation": [
						"Test Get Test Report"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/test_runs/{test_run_id}/start",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Start Test Run"
					]
				}
			}
		},
		{
			"displayName": "Test Run ID",
			"name": "test_run_id",
			"required": true,
			"description": "The ID of the test run",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Start Test Run"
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
						"Test"
					],
					"operation": [
						"Test Start Test Run"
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
						"Test"
					],
					"operation": [
						"Test Start Test Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Device Selection",
			"name": "device_selection",
			"type": "string",
			"default": "",
			"description": "Device selection string.",
			"routing": {
				"send": {
					"property": "device_selection",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Start Test Run"
					]
				}
			}
		},
		{
			"displayName": "Language",
			"name": "language",
			"type": "string",
			"default": "",
			"description": "Language that should be used to run tests.",
			"routing": {
				"send": {
					"property": "language",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Start Test Run"
					]
				}
			}
		},
		{
			"displayName": "Locale",
			"name": "locale",
			"type": "string",
			"default": "",
			"description": "Locale that should be used to run tests.",
			"routing": {
				"send": {
					"property": "locale",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Start Test Run"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Test Framework",
			"name": "test_framework",
			"type": "string",
			"default": "",
			"description": "Test framework used by tests.",
			"routing": {
				"send": {
					"property": "test_framework",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Start Test Run"
					]
				}
			}
		},
		{
			"displayName": "Test Parameters",
			"name": "test_parameters",
			"type": "json",
			"default": "{}",
			"description": "A JSON dictionary with additional test parameters",
			"routing": {
				"send": {
					"property": "test_parameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Start Test Run"
					]
				}
			}
		},
		{
			"displayName": "Test Series",
			"name": "test_series",
			"type": "string",
			"default": "",
			"description": "Name of the test series.",
			"routing": {
				"send": {
					"property": "test_series",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Start Test Run"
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
						"Test"
					],
					"operation": [
						"Test Start Test Run"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/test_runs/{test_run_id}/state",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Get Test Run State"
					]
				}
			}
		},
		{
			"displayName": "Test Run ID",
			"name": "test_run_id",
			"required": true,
			"description": "The ID of the test run",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Get Test Run State"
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
						"Test"
					],
					"operation": [
						"Test Get Test Run State"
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
						"Test"
					],
					"operation": [
						"Test Get Test Run State"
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
						"Test"
					],
					"operation": [
						"Test Get Test Run State"
					]
				}
			}
		},
		{
			"displayName": "PUT /v0.1/apps/{owner_name}/{app_name}/test_runs/{test_run_id}/stop",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Stop Test Run"
					]
				}
			}
		},
		{
			"displayName": "Test Run ID",
			"name": "test_run_id",
			"required": true,
			"description": "The ID of the test run to be stopped",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Stop Test Run"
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
						"Test"
					],
					"operation": [
						"Test Stop Test Run"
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
						"Test"
					],
					"operation": [
						"Test Stop Test Run"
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
						"Test"
					],
					"operation": [
						"Test Stop Test Run"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/test_series",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Get All Test Series"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"description": "A query string to filter test series",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "query",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Get All Test Series"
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
						"Test"
					],
					"operation": [
						"Test Get All Test Series"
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
						"Test"
					],
					"operation": [
						"Test Get All Test Series"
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
						"Test"
					],
					"operation": [
						"Test Get All Test Series"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/test_series",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Create Test Series"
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
						"Test"
					],
					"operation": [
						"Test Create Test Series"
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
						"Test"
					],
					"operation": [
						"Test Create Test Series"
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
			"description": "Name of the new test series",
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
						"Test"
					],
					"operation": [
						"Test Create Test Series"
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
						"Test"
					],
					"operation": [
						"Test Create Test Series"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/test_series/{test_series_slug}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Delete Test Series"
					]
				}
			}
		},
		{
			"displayName": "Test Series Slug",
			"name": "test_series_slug",
			"required": true,
			"description": "The slug of the test series",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Delete Test Series"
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
						"Test"
					],
					"operation": [
						"Test Delete Test Series"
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
						"Test"
					],
					"operation": [
						"Test Delete Test Series"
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
						"Test"
					],
					"operation": [
						"Test Delete Test Series"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v0.1/apps/{owner_name}/{app_name}/test_series/{test_series_slug}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Patch Test Series"
					]
				}
			}
		},
		{
			"displayName": "Test Series Slug",
			"name": "test_series_slug",
			"required": true,
			"description": "The slug of the test series",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Patch Test Series"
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
						"Test"
					],
					"operation": [
						"Test Patch Test Series"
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
						"Test"
					],
					"operation": [
						"Test Patch Test Series"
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
			"description": "Name of the new test series",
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
						"Test"
					],
					"operation": [
						"Test Patch Test Series"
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
						"Test"
					],
					"operation": [
						"Test Patch Test Series"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/test_series/{test_series_slug}/test_runs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Get All Test Runs For Series"
					]
				}
			}
		},
		{
			"displayName": "Test Series Slug",
			"name": "test_series_slug",
			"required": true,
			"description": "The slug of the test series",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Get All Test Runs For Series"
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
						"Test"
					],
					"operation": [
						"Test Get All Test Runs For Series"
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
						"Test"
					],
					"operation": [
						"Test Get All Test Runs For Series"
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
						"Test"
					],
					"operation": [
						"Test Get All Test Runs For Series"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/user/device_sets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test List Device Sets Of User"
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
						"Test"
					],
					"operation": [
						"Test List Device Sets Of User"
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
						"Test"
					],
					"operation": [
						"Test List Device Sets Of User"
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
						"Test"
					],
					"operation": [
						"Test List Device Sets Of User"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/user/device_sets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Create Device Set Of User"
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
						"Test"
					],
					"operation": [
						"Test Create Device Set Of User"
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
						"Test"
					],
					"operation": [
						"Test Create Device Set Of User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Devices",
			"name": "devices",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "List of device IDs",
			"routing": {
				"send": {
					"property": "devices",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Create Device Set Of User"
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
			"description": "The name of the device set",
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
						"Test"
					],
					"operation": [
						"Test Create Device Set Of User"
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
						"Test"
					],
					"operation": [
						"Test Create Device Set Of User"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/user/device_sets/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Delete Device Set Of User"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The UUID of the device set",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Delete Device Set Of User"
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
						"Test"
					],
					"operation": [
						"Test Delete Device Set Of User"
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
						"Test"
					],
					"operation": [
						"Test Delete Device Set Of User"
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
						"Test"
					],
					"operation": [
						"Test Delete Device Set Of User"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/user/device_sets/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Get Device Set Of User"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The UUID of the device set",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Get Device Set Of User"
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
						"Test"
					],
					"operation": [
						"Test Get Device Set Of User"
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
						"Test"
					],
					"operation": [
						"Test Get Device Set Of User"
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
						"Test"
					],
					"operation": [
						"Test Get Device Set Of User"
					]
				}
			}
		},
		{
			"displayName": "PUT /v0.1/apps/{owner_name}/{app_name}/user/device_sets/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Update Device Set Of User"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "The UUID of the device set",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Update Device Set Of User"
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
						"Test"
					],
					"operation": [
						"Test Update Device Set Of User"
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
						"Test"
					],
					"operation": [
						"Test Update Device Set Of User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Devices",
			"name": "devices",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "List of device IDs",
			"routing": {
				"send": {
					"property": "devices",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Test"
					],
					"operation": [
						"Test Update Device Set Of User"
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
			"description": "The name of the device set",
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
						"Test"
					],
					"operation": [
						"Test Update Device Set Of User"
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
						"Test"
					],
					"operation": [
						"Test Update Device Set Of User"
					]
				}
			}
		},
];
