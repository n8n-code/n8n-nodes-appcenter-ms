import type { INodeProperties } from 'n8n-workflow';

export const distributeDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					]
				}
			},
			"options": [
				{
					"name": "Apple Mapping Delete",
					"value": "Apple Mapping Delete",
					"action": "Apple Mapping Delete",
					"description": "Delete mapping of apple app to an existing app in apple store.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/apple_mapping"
						}
					}
				},
				{
					"name": "Apple Mapping Get",
					"value": "Apple Mapping Get",
					"action": "Apple Mapping Get",
					"description": "Get mapping of apple app to an existing app in apple store.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/apple_mapping"
						}
					}
				},
				{
					"name": "Apple Mapping Create",
					"value": "Apple Mapping Create",
					"action": "Apple Mapping Create",
					"description": "Create a mapping for an existing app in apple store for the specified application.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/apple_mapping"
						}
					}
				},
				{
					"name": "Devices List",
					"value": "Devices List",
					"action": "Devices List",
					"description": "Returns all devices associated with the given distribution group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/distribution_groups/{{$parameter[\"distribution_group_name\"]}}/devices"
						}
					}
				},
				{
					"name": "Devices List CSV Format",
					"value": "Devices List CSV Format",
					"action": "Devices List CSV Format",
					"description": "Returns all devices associated with the given distribution group.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/distribution_groups/{{$parameter[\"distribution_group_name\"]}}/devices/download_devices_list"
						}
					}
				},
				{
					"name": "Releases List By Distribution Group",
					"value": "Releases List By Distribution Group",
					"action": "Releases List By Distribution Group",
					"description": "Return basic information about distributed releases in a given distribution group.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/distribution_groups/{{$parameter[\"distribution_group_name\"]}}/releases"
						}
					}
				},
				{
					"name": "Releases Delete With Distribution Group ID",
					"value": "Releases Delete With Distribution Group ID",
					"action": "Releases Delete With Distribution Group ID",
					"description": "Deletes a release with id 'release_id' in a given distribution group.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/distribution_groups/{{$parameter[\"distribution_group_name\"]}}/releases/{{$parameter[\"release_id\"]}}"
						}
					}
				},
				{
					"name": "Releases Get Latest By Distribution Group",
					"value": "Releases Get Latest By Distribution Group",
					"action": "Releases Get Latest By Distribution Group",
					"description": "Return detailed information about a distributed release in a given distribution group.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/distribution_groups/{{$parameter[\"distribution_group_name\"]}}/releases/{{$parameter[\"release_id\"]}}"
						}
					}
				},
				{
					"name": "Stores List",
					"value": "Stores List",
					"action": "Stores List",
					"description": "Get all the store details from Storage store table for a particular application.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/distribution_stores"
						}
					}
				},
				{
					"name": "Stores Create",
					"value": "Stores Create",
					"action": "Stores Create",
					"description": "Create a new external store for the specified application.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/distribution_stores"
						}
					}
				},
				{
					"name": "Stores Delete",
					"value": "Stores Delete",
					"action": "Stores Delete",
					"description": "delete the store based on specific store name.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/distribution_stores/{{$parameter[\"store_name\"]}}"
						}
					}
				},
				{
					"name": "Stores Get",
					"value": "Stores Get",
					"action": "Stores Get",
					"description": "Return the store details for specified store name.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/distribution_stores/{{$parameter[\"store_name\"]}}"
						}
					}
				},
				{
					"name": "Stores Patch",
					"value": "Stores Patch",
					"action": "Stores Patch",
					"description": "Update the store.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/distribution_stores/{{$parameter[\"store_name\"]}}"
						}
					}
				},
				{
					"name": "Store Releases Get Latest",
					"value": "Store Releases Get Latest",
					"action": "Store Releases Get Latest",
					"description": "Returns the latest release published in a store.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/distribution_stores/{{$parameter[\"store_name\"]}}/latest_release"
						}
					}
				},
				{
					"name": "Store Releases List",
					"value": "Store Releases List",
					"action": "Store Releases List",
					"description": "Return all releases published  in a store",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/distribution_stores/{{$parameter[\"store_name\"]}}/releases"
						}
					}
				},
				{
					"name": "Store Releases Delete",
					"value": "Store Releases Delete",
					"action": "Store Releases Delete",
					"description": "delete the release with release Id",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/distribution_stores/{{$parameter[\"store_name\"]}}/releases/{{$parameter[\"release_id\"]}}"
						}
					}
				},
				{
					"name": "Store Releases Get",
					"value": "Store Releases Get",
					"action": "Store Releases Get",
					"description": "Return releases published in a store for releaseId and storeId",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/distribution_stores/{{$parameter[\"store_name\"]}}/releases/{{$parameter[\"release_id\"]}}"
						}
					}
				},
				{
					"name": "Store Releases Get Publish Error",
					"value": "Store Releases Get Publish Error",
					"action": "Store Releases Get Publish Error",
					"description": "Return the Error Details of release which failed in publishing.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/distribution_stores/{{$parameter[\"store_name\"]}}/releases/{{$parameter[\"release_id\"]}}/publish_error_details"
						}
					}
				},
				{
					"name": "Store Release Publish Logs Get",
					"value": "Store Release Publish Logs Get",
					"action": "Store Release Publish Logs Get",
					"description": "Returns publish logs for a particular release published to a particular store",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/distribution_stores/{{$parameter[\"store_name\"]}}/releases/{{$parameter[\"release_id\"]}}/publish_logs"
						}
					}
				},
				{
					"name": "Store Releases Get Real Time Status By Release ID",
					"value": "Store Releases Get Real Time Status By Release ID",
					"action": "Store Releases Get Real Time Status By Release ID",
					"description": "Return the Real time Status publishing of release from store.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/distribution_stores/{{$parameter[\"store_name\"]}}/releases/{{$parameter[\"release_id\"]}}/realtimestatus"
						}
					}
				},
				{
					"name": "Releases List Latest",
					"value": "Releases List Latest",
					"action": "Releases List Latest",
					"description": "Get the latest release from every distribution group associated with an application.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/recent_releases"
						}
					}
				},
				{
					"name": "Releases List",
					"value": "Releases List",
					"action": "Releases List",
					"description": "Return basic information about releases.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/releases"
						}
					}
				},
				{
					"name": "Releases Delete",
					"value": "Releases Delete",
					"action": "Releases Delete",
					"description": "Deletes a release.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/releases/{{$parameter[\"release_id\"]}}"
						}
					}
				},
				{
					"name": "Releases Get Latest By User",
					"value": "Releases Get Latest By User",
					"action": "Releases Get Latest By User",
					"description": "Get a release with id `release_id`. If `release_id` is `latest`, return the latest release that was distributed to the current user (from all the distribution groups).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/releases/{{$parameter[\"release_id\"]}}"
						}
					}
				},
				{
					"name": "Releases Update",
					"value": "Releases Update",
					"action": "Releases Update",
					"description": "Updates a release.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/releases/{{$parameter[\"release_id\"]}}"
						}
					}
				},
				{
					"name": "Releases Update Details",
					"value": "Releases Update Details",
					"action": "Releases Update Details",
					"description": "Update details of a release.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/releases/{{$parameter[\"release_id\"]}}"
						}
					}
				},
				{
					"name": "Releases Add Distribution Group",
					"value": "Releases Add Distribution Group",
					"action": "Releases Add Distribution Group",
					"description": "Distributes a release to a group",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/releases/{{$parameter[\"release_id\"]}}/groups"
						}
					}
				},
				{
					"name": "Releases Delete Distribution Group",
					"value": "Releases Delete Distribution Group",
					"action": "Releases Delete Distribution Group",
					"description": "Delete the given distribution group from the release",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/releases/{{$parameter[\"release_id\"]}}/groups/{{$parameter[\"group_id\"]}}"
						}
					}
				},
				{
					"name": "Releases Put Distribution Group",
					"value": "Releases Put Distribution Group",
					"action": "Releases Put Distribution Group",
					"description": "Update details about the specified distribution group associated with the release",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/releases/{{$parameter[\"release_id\"]}}/groups/{{$parameter[\"group_id\"]}}"
						}
					}
				},
				{
					"name": "Provisioning Profile",
					"value": "Provisioning Profile",
					"action": "Provisioning Profile",
					"description": "Return information about the provisioning profile. Only available for iOS.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/releases/{{$parameter[\"release_id\"]}}/provisioning_profile"
						}
					}
				},
				{
					"name": "Releases Add Store",
					"value": "Releases Add Store",
					"action": "Releases Add Store",
					"description": "Distributes a release to a store",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/releases/{{$parameter[\"release_id\"]}}/stores"
						}
					}
				},
				{
					"name": "Releases Delete Distribution Store",
					"value": "Releases Delete Distribution Store",
					"action": "Releases Delete Distribution Store",
					"description": "Delete the given distribution store from the release",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/releases/{{$parameter[\"release_id\"]}}/stores/{{$parameter[\"store_id\"]}}"
						}
					}
				},
				{
					"name": "Releases Add Testers",
					"value": "Releases Add Testers",
					"action": "Releases Add Testers",
					"description": "Distributes a release to a user",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/releases/{{$parameter[\"release_id\"]}}/testers"
						}
					}
				},
				{
					"name": "Releases Delete Distribution Tester",
					"value": "Releases Delete Distribution Tester",
					"action": "Releases Delete Distribution Tester",
					"description": "Delete the given tester from the release",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/releases/{{$parameter[\"release_id\"]}}/testers/{{$parameter[\"tester_id\"]}}"
						}
					}
				},
				{
					"name": "Releases Put Distribution Tester",
					"value": "Releases Put Distribution Tester",
					"action": "Releases Put Distribution Tester",
					"description": "Update details about the specified tester associated with the release",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/releases/{{$parameter[\"release_id\"]}}/testers/{{$parameter[\"tester_id\"]}}"
						}
					}
				},
				{
					"name": "Devices Get Release Update Devices Status",
					"value": "Devices Get Release Update Devices Status",
					"action": "Devices Get Release Update Devices Status",
					"description": "Returns the resign status to the caller",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/releases/{{$parameter[\"release_id\"]}}/update_devices/{{$parameter[\"resign_id\"]}}"
						}
					}
				},
				{
					"name": "Store Notifications Get Notification By App ID",
					"value": "Store Notifications Get Notification By App ID",
					"action": "Store Notifications Get Notification By App ID",
					"description": "Application specific store service status",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/store_service_status"
						}
					}
				},
				{
					"name": "Releases Delete Tester From Destinations",
					"value": "Releases Delete Tester From Destinations",
					"action": "Releases Delete Tester From Destinations",
					"description": "Delete the given tester from the all releases",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/testers/{{$parameter[\"tester_id\"]}}"
						}
					}
				},
				{
					"name": "Releases Create Release Upload",
					"value": "Releases Create Release Upload",
					"action": "Releases Create Release Upload",
					"description": "Initiate a new release upload. This API is part of multi-step upload process.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/uploads/releases"
						}
					}
				},
				{
					"name": "Releases Get Release Upload Status",
					"value": "Releases Get Release Upload Status",
					"action": "Releases Get Release Upload Status",
					"description": "Get the current status of the release upload.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/uploads/releases/{{$parameter[\"upload_id\"]}}"
						}
					}
				},
				{
					"name": "Releases Update Release Upload Status",
					"value": "Releases Update Release Upload Status",
					"action": "Releases Update Release Upload Status",
					"description": "Update the current status of the release upload.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/uploads/releases/{{$parameter[\"upload_id\"]}}"
						}
					}
				},
				{
					"name": "Releases Get Ios Manifest",
					"value": "Releases Get Ios Manifest",
					"action": "Releases Get Ios Manifest",
					"description": "Returns the manifest.plist in XML format for installing the release on a device. Only available for iOS.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/public/apps/{{$parameter[\"app_id\"]}}/releases/{{$parameter[\"release_id\"]}}/ios_manifest"
						}
					}
				},
				{
					"name": "Distibution Releases Install Analytics",
					"value": "Distibution Releases Install Analytics",
					"action": "Distibution Releases Install Analytics",
					"description": "Notify download(s) for the provided distribution release(s).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/public/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/install_analytics"
						}
					}
				},
				{
					"name": "Releases Get Latest By Public Distribution Group",
					"value": "Releases Get Latest By Public Distribution Group",
					"action": "Releases Get Latest By Public Distribution Group",
					"description": "Get a release with 'latest' for the given public group.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/public/sdk/apps/{{$parameter[\"app_secret\"]}}/distribution_groups/{{$parameter[\"distribution_group_id\"]}}/releases/latest"
						}
					}
				},
				{
					"name": "Releases Get Public Groups For Release By Hash",
					"value": "Releases Get Public Groups For Release By Hash",
					"action": "Releases Get Public Groups For Release By Hash",
					"description": "Get all public distribution groups that a given release has been distributed to",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/public/sdk/apps/{{$parameter[\"app_secret\"]}}/releases/{{$parameter[\"release_hash\"]}}/public_distribution_groups"
						}
					}
				},
				{
					"name": "Releases Get Sparkle Feed",
					"value": "Releases Get Sparkle Feed",
					"action": "Releases Get Sparkle Feed",
					"description": "Gets the sparkle feed of the releases that are distributed to all the public distribution groups.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/public/sparkle/apps/{{$parameter[\"app_secret\"]}}"
						}
					}
				},
				{
					"name": "Releases Get Latest Private Release",
					"value": "Releases Get Latest Private Release",
					"action": "Releases Get Latest Private Release",
					"description": "Get the latest release distributed to a private group the given user is a member of for the given app.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/sdk/apps/{{$parameter[\"app_secret\"]}}/releases/private/latest"
						}
					}
				},
				{
					"name": "Releases Get Latest By Hash",
					"value": "Releases Get Latest By Hash",
					"action": "Releases Get Latest By Hash",
					"description": "If 'latest' is not specified then it will return the specified release if it's enabled. If 'latest' is specified, regardless of whether a release hash is provided, the latest enabled release is returned.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/sdk/apps/{{$parameter[\"app_secret\"]}}/releases/{{$parameter[\"release_hash\"]}}"
						}
					}
				},
				{
					"name": "Devices User Devices List",
					"value": "Devices User Devices List",
					"action": "Devices User Devices List",
					"description": "Returns all devices associated with the given user.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/user/devices"
						}
					}
				},
				{
					"name": "Devices Remove User Device",
					"value": "Devices Remove User Device",
					"action": "Devices Remove User Device",
					"description": "Removes an existing device from a user",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/user/devices/{{$parameter[\"device_udid\"]}}"
						}
					}
				},
				{
					"name": "Devices Device Details",
					"value": "Devices Device Details",
					"action": "Devices Device Details",
					"description": "Returns the device details.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/user/devices/{{$parameter[\"device_udid\"]}}"
						}
					}
				},
				{
					"name": "Devices Register User For Device",
					"value": "Devices Register User For Device",
					"action": "Devices Register User For Device",
					"description": "Registers a user for an existing device",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/users/{{$parameter[\"user_id\"]}}/devices/register"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/apple_mapping",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Apple Mapping Delete"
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
						"Distribute"
					],
					"operation": [
						"Apple Mapping Delete"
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
						"Distribute"
					],
					"operation": [
						"Apple Mapping Delete"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/apple_mapping<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Apple Mapping Delete"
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
						"Distribute"
					],
					"operation": [
						"Apple Mapping Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/apple_mapping",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Apple Mapping Get"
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
						"Distribute"
					],
					"operation": [
						"Apple Mapping Get"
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
						"Distribute"
					],
					"operation": [
						"Apple Mapping Get"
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
						"Distribute"
					],
					"operation": [
						"Apple Mapping Get"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/apple_mapping",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Apple Mapping Create"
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
						"Distribute"
					],
					"operation": [
						"Apple Mapping Create"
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
						"Distribute"
					],
					"operation": [
						"Apple Mapping Create"
					]
				}
			}
		},
		{
			"displayName": "Apple ID",
			"name": "apple_id",
			"type": "string",
			"default": "",
			"description": "ID of the apple application in apple store, takes precedence over bundle_identifier when both are provided",
			"routing": {
				"send": {
					"property": "apple_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Apple Mapping Create"
					]
				}
			}
		},
		{
			"displayName": "Bundle Identifier",
			"name": "bundle_identifier",
			"type": "string",
			"default": "",
			"description": "Bundle Identifier of the apple package",
			"routing": {
				"send": {
					"property": "bundle_identifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Apple Mapping Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Connection ID",
			"name": "service_connection_id",
			"type": "string",
			"default": "",
			"description": "Id for the shared service connection. In case of Apple AppStore, this connection will be used to create and connect to the Apple AppStore in Mobile Center.",
			"routing": {
				"send": {
					"property": "service_connection_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Apple Mapping Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Team Identifier",
			"name": "team_identifier",
			"type": "string",
			"default": "",
			"description": "ID of the Team associated with the app in apple store",
			"routing": {
				"send": {
					"property": "team_identifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Apple Mapping Create"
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
						"Distribute"
					],
					"operation": [
						"Apple Mapping Create"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/distribution_groups/{distribution_group_name}/devices",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Devices List"
					]
				}
			}
		},
		{
			"displayName": "Distribution Group Name",
			"name": "distribution_group_name",
			"required": true,
			"description": "The name of the distribution group.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Devices List"
					]
				}
			}
		},
		{
			"displayName": "Release ID",
			"name": "release_id",
			"description": "when provided, gets the provisioning state of the devices owned by users of this distribution group when compared to the provided release.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "release_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Devices List"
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
						"Distribute"
					],
					"operation": [
						"Devices List"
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
						"Distribute"
					],
					"operation": [
						"Devices List"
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
						"Distribute"
					],
					"operation": [
						"Devices List"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/distribution_groups/{distribution_group_name}/devices/download_devices_list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Devices List CSV Format"
					]
				}
			}
		},
		{
			"displayName": "Distribution Group Name",
			"name": "distribution_group_name",
			"required": true,
			"description": "The name of the distribution group.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Devices List CSV Format"
					]
				}
			}
		},
		{
			"displayName": "Unprovisioned Only",
			"name": "unprovisioned_only",
			"description": "when true, filters out provisioned devices",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "unprovisioned_only",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Devices List CSV Format"
					]
				}
			}
		},
		{
			"displayName": "Udids",
			"name": "udids",
			"description": "multiple UDIDs which should be part of the resulting CSV.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "udids",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Devices List CSV Format"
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
						"Distribute"
					],
					"operation": [
						"Devices List CSV Format"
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
						"Distribute"
					],
					"operation": [
						"Devices List CSV Format"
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
						"Distribute"
					],
					"operation": [
						"Devices List CSV Format"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/distribution_groups/{distribution_group_name}/releases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases List By Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "Distribution Group Name",
			"name": "distribution_group_name",
			"required": true,
			"description": "The name of the distribution group.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases List By Distribution Group"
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
						"Distribute"
					],
					"operation": [
						"Releases List By Distribution Group"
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
						"Distribute"
					],
					"operation": [
						"Releases List By Distribution Group"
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
						"Distribute"
					],
					"operation": [
						"Releases List By Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/distribution_groups/{distribution_group_name}/releases/{release_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Delete With Distribution Group ID"
					]
				}
			}
		},
		{
			"displayName": "Owner Name",
			"name": "owner_name",
			"required": true,
			"description": "The name of the app owner",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Delete With Distribution Group ID"
					]
				}
			}
		},
		{
			"displayName": "App Name",
			"name": "app_name",
			"required": true,
			"description": "The name of the app",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Delete With Distribution Group ID"
					]
				}
			}
		},
		{
			"displayName": "Distribution Group Name",
			"name": "distribution_group_name",
			"required": true,
			"description": "The name of the distribution group.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Delete With Distribution Group ID"
					]
				}
			}
		},
		{
			"displayName": "Release ID",
			"name": "release_id",
			"required": true,
			"description": "The ID identifying the unique release.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Delete With Distribution Group ID"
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
						"Distribute"
					],
					"operation": [
						"Releases Delete With Distribution Group ID"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/distribution_groups/{distribution_group_name}/releases/{release_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Latest By Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "Owner Name",
			"name": "owner_name",
			"required": true,
			"description": "The name of the app owner",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Latest By Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "App Name",
			"name": "app_name",
			"required": true,
			"description": "The name of the app",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Latest By Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "Distribution Group Name",
			"name": "distribution_group_name",
			"required": true,
			"description": "The name of the distribution group.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Latest By Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "Release ID",
			"name": "release_id",
			"required": true,
			"description": "Also supports the constant `latest`, which will return the latest release in the distribution group.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Latest By Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "Is Install Page",
			"name": "is_install_page",
			"description": "The check if the request is from Install page",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "is_install_page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Latest By Distribution Group"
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
						"Distribute"
					],
					"operation": [
						"Releases Get Latest By Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/distribution_stores",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Stores List"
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
						"Distribute"
					],
					"operation": [
						"Stores List"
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
						"Distribute"
					],
					"operation": [
						"Stores List"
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
						"Distribute"
					],
					"operation": [
						"Stores List"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/distribution_stores",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Stores Create"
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
						"Distribute"
					],
					"operation": [
						"Stores Create"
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
						"Distribute"
					],
					"operation": [
						"Stores Create"
					]
				}
			}
		},
		{
			"displayName": "Intune Details",
			"name": "intune_details",
			"type": "string",
			"default": {
				"app_category": {},
				"secret_json": {},
				"target_audience": {}
			},
			"routing": {
				"send": {
					"property": "intune_details",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Stores Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "name of the store. In case of googleplay, and Apple store this is fixed to Production.",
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
						"Distribute"
					],
					"operation": [
						"Stores Create"
					]
				}
			}
		},
		{
			"displayName": "Service Connection ID",
			"name": "service_connection_id",
			"type": "string",
			"default": "",
			"description": "Id for the shared service connection. In case of Apple AppStore, this connection will be used to create and connect to the Apple AppStore in Mobile Center.",
			"routing": {
				"send": {
					"property": "service_connection_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Stores Create"
					]
				}
			}
		},
		{
			"displayName": "Track",
			"name": "track",
			"type": "options",
			"default": "production",
			"description": "track of the store. Can be production, alpha & beta for googleplay. Can be production, testflight-internal & testflight-external for Apple Store.",
			"options": [
				{
					"name": "Production",
					"value": "production"
				},
				{
					"name": "Alpha",
					"value": "alpha"
				},
				{
					"name": "Beta",
					"value": "beta"
				},
				{
					"name": "Testflight Internal",
					"value": "testflight-internal"
				},
				{
					"name": "Testflight External",
					"value": "testflight-external"
				}
			],
			"routing": {
				"send": {
					"property": "track",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Stores Create"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "googleplay",
			"description": "store Type",
			"options": [
				{
					"name": "Googleplay",
					"value": "googleplay"
				},
				{
					"name": "Apple",
					"value": "apple"
				},
				{
					"name": "Intune",
					"value": "intune"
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
						"Distribute"
					],
					"operation": [
						"Stores Create"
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
						"Distribute"
					],
					"operation": [
						"Stores Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/distribution_stores/{store_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Stores Delete"
					]
				}
			}
		},
		{
			"displayName": "Store Name",
			"name": "store_name",
			"required": true,
			"description": "The name of the store",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Stores Delete"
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
						"Distribute"
					],
					"operation": [
						"Stores Delete"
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
						"Distribute"
					],
					"operation": [
						"Stores Delete"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/distribution_stores/{store_name}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Stores Delete"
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
						"Distribute"
					],
					"operation": [
						"Stores Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/distribution_stores/{store_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Stores Get"
					]
				}
			}
		},
		{
			"displayName": "Store Name",
			"name": "store_name",
			"required": true,
			"description": "The name of the store",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Stores Get"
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
						"Distribute"
					],
					"operation": [
						"Stores Get"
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
						"Distribute"
					],
					"operation": [
						"Stores Get"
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
						"Distribute"
					],
					"operation": [
						"Stores Get"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v0.1/apps/{owner_name}/{app_name}/distribution_stores/{store_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Stores Patch"
					]
				}
			}
		},
		{
			"displayName": "Store Name",
			"name": "store_name",
			"required": true,
			"description": "The name of the store",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Stores Patch"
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
						"Distribute"
					],
					"operation": [
						"Stores Patch"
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
						"Distribute"
					],
					"operation": [
						"Stores Patch"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Connection ID",
			"name": "service_connection_id",
			"type": "string",
			"default": "",
			"description": "Service connection id to updated.",
			"routing": {
				"send": {
					"property": "service_connection_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Stores Patch"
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
						"Distribute"
					],
					"operation": [
						"Stores Patch"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/distribution_stores/{store_name}/latest_release",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Store Releases Get Latest"
					]
				}
			}
		},
		{
			"displayName": "Store Name",
			"name": "store_name",
			"required": true,
			"description": "The name of the store",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Store Releases Get Latest"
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
						"Distribute"
					],
					"operation": [
						"Store Releases Get Latest"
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
						"Distribute"
					],
					"operation": [
						"Store Releases Get Latest"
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
						"Distribute"
					],
					"operation": [
						"Store Releases Get Latest"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/distribution_stores/{store_name}/releases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Store Releases List"
					]
				}
			}
		},
		{
			"displayName": "Store Name",
			"name": "store_name",
			"required": true,
			"description": "The name of the store",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Store Releases List"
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
						"Distribute"
					],
					"operation": [
						"Store Releases List"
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
						"Distribute"
					],
					"operation": [
						"Store Releases List"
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
						"Distribute"
					],
					"operation": [
						"Store Releases List"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/distribution_stores/{store_name}/releases/{release_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Store Releases Delete"
					]
				}
			}
		},
		{
			"displayName": "Store Name",
			"name": "store_name",
			"required": true,
			"description": "The name of the store",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Store Releases Delete"
					]
				}
			}
		},
		{
			"displayName": "Release ID",
			"name": "release_id",
			"required": true,
			"description": "The id of the release",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Store Releases Delete"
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
						"Distribute"
					],
					"operation": [
						"Store Releases Delete"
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
						"Distribute"
					],
					"operation": [
						"Store Releases Delete"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/distribution_stores/{store_name}/releases/{release_id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Store Releases Delete"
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
						"Distribute"
					],
					"operation": [
						"Store Releases Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/distribution_stores/{store_name}/releases/{release_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Store Releases Get"
					]
				}
			}
		},
		{
			"displayName": "Store Name",
			"name": "store_name",
			"required": true,
			"description": "The name of the store",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Store Releases Get"
					]
				}
			}
		},
		{
			"displayName": "Release ID",
			"name": "release_id",
			"required": true,
			"description": "The name of the store",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Store Releases Get"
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
						"Distribute"
					],
					"operation": [
						"Store Releases Get"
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
						"Distribute"
					],
					"operation": [
						"Store Releases Get"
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
						"Distribute"
					],
					"operation": [
						"Store Releases Get"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/distribution_stores/{store_name}/releases/{release_id}/publish_error_details",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Store Releases Get Publish Error"
					]
				}
			}
		},
		{
			"displayName": "Store Name",
			"name": "store_name",
			"required": true,
			"description": "The name of the store",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Store Releases Get Publish Error"
					]
				}
			}
		},
		{
			"displayName": "Release ID",
			"name": "release_id",
			"required": true,
			"description": "The id of the release",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Store Releases Get Publish Error"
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
						"Distribute"
					],
					"operation": [
						"Store Releases Get Publish Error"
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
						"Distribute"
					],
					"operation": [
						"Store Releases Get Publish Error"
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
						"Distribute"
					],
					"operation": [
						"Store Releases Get Publish Error"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/distribution_stores/{store_name}/releases/{release_id}/publish_logs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Store Release Publish Logs Get"
					]
				}
			}
		},
		{
			"displayName": "Store Name",
			"name": "store_name",
			"required": true,
			"description": "The name of the store",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Store Release Publish Logs Get"
					]
				}
			}
		},
		{
			"displayName": "Release ID",
			"name": "release_id",
			"required": true,
			"description": "The ID of the realease",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Store Release Publish Logs Get"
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
						"Distribute"
					],
					"operation": [
						"Store Release Publish Logs Get"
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
						"Distribute"
					],
					"operation": [
						"Store Release Publish Logs Get"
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
						"Distribute"
					],
					"operation": [
						"Store Release Publish Logs Get"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/distribution_stores/{store_name}/releases/{release_id}/realtimestatus",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Store Releases Get Real Time Status By Release ID"
					]
				}
			}
		},
		{
			"displayName": "Store Name",
			"name": "store_name",
			"required": true,
			"description": "The name of the store",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Store Releases Get Real Time Status By Release ID"
					]
				}
			}
		},
		{
			"displayName": "Release ID",
			"name": "release_id",
			"required": true,
			"description": "The id of the release",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Store Releases Get Real Time Status By Release ID"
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
						"Distribute"
					],
					"operation": [
						"Store Releases Get Real Time Status By Release ID"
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
						"Distribute"
					],
					"operation": [
						"Store Releases Get Real Time Status By Release ID"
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
						"Distribute"
					],
					"operation": [
						"Store Releases Get Real Time Status By Release ID"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/recent_releases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases List Latest"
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
						"Distribute"
					],
					"operation": [
						"Releases List Latest"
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
						"Distribute"
					],
					"operation": [
						"Releases List Latest"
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
						"Distribute"
					],
					"operation": [
						"Releases List Latest"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/releases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases List"
					]
				}
			}
		},
		{
			"displayName": "Published Only",
			"name": "published_only",
			"description": "When *true*, filters out releases that were uploaded but were never distributed. Releases that under deleted distribution groups will not be filtered out.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "published_only",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases List"
					]
				}
			}
		},
		{
			"displayName": "Scope",
			"name": "scope",
			"description": "When the scope is 'tester', only includes releases that have been distributed to groups that the user belongs to.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "scope",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases List"
					]
				}
			}
		},
		{
			"displayName": "Top",
			"name": "top",
			"description": "The number of releases to return",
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
						"Distribute"
					],
					"operation": [
						"Releases List"
					]
				}
			}
		},
		{
			"displayName": "Release ID",
			"name": "releaseId",
			"description": "The id of a release",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "releaseId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases List"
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
						"Distribute"
					],
					"operation": [
						"Releases List"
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
						"Distribute"
					],
					"operation": [
						"Releases List"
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
						"Distribute"
					],
					"operation": [
						"Releases List"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/releases/{release_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Delete"
					]
				}
			}
		},
		{
			"displayName": "Release ID",
			"name": "release_id",
			"required": true,
			"description": "The ID of the release",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Delete"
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
						"Distribute"
					],
					"operation": [
						"Releases Delete"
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
						"Distribute"
					],
					"operation": [
						"Releases Delete"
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
						"Distribute"
					],
					"operation": [
						"Releases Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/releases/{release_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Latest By User"
					]
				}
			}
		},
		{
			"displayName": "Release ID",
			"name": "release_id",
			"required": true,
			"description": "The ID of the release, or `latest` to get the latest release from all the distribution groups assigned to the current user.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Latest By User"
					]
				}
			}
		},
		{
			"displayName": "Udid",
			"name": "udid",
			"description": "when supplied, this call will also check if the given UDID is provisioned. Will be ignored for non-iOS platforms. The value will be returned in the property is_udid_provisioned.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "udid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Latest By User"
					]
				}
			}
		},
		{
			"displayName": "Is Install Page",
			"name": "is_install_page",
			"description": "The check if the request is from Install page",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "is_install_page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Latest By User"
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
						"Distribute"
					],
					"operation": [
						"Releases Get Latest By User"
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
						"Distribute"
					],
					"operation": [
						"Releases Get Latest By User"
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
						"Distribute"
					],
					"operation": [
						"Releases Get Latest By User"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v0.1/apps/{owner_name}/{app_name}/releases/{release_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Update"
					]
				}
			}
		},
		{
			"displayName": "Release ID",
			"name": "release_id",
			"required": true,
			"description": "The ID of the release",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Update"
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
						"Distribute"
					],
					"operation": [
						"Releases Update"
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
						"Distribute"
					],
					"operation": [
						"Releases Update"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v0.1/apps/{owner_name}/{app_name}/releases/{release_id}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Update"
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
						"Distribute"
					],
					"operation": [
						"Releases Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /v0.1/apps/{owner_name}/{app_name}/releases/{release_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Update Details"
					]
				}
			}
		},
		{
			"displayName": "Release ID",
			"name": "release_id",
			"required": true,
			"description": "The ID of the release",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Update Details"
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
						"Distribute"
					],
					"operation": [
						"Releases Update Details"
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
						"Distribute"
					],
					"operation": [
						"Releases Update Details"
					]
				}
			}
		},
		{
			"displayName": "Build",
			"name": "build",
			"type": "json",
			"default": "{}",
			"description": "Contains metadata about the build that produced the release being uploaded",
			"routing": {
				"send": {
					"property": "build",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Update Details"
					]
				}
			}
		},
		{
			"displayName": "Enabled",
			"name": "enabled",
			"type": "boolean",
			"default": true,
			"description": "Toggle this release to be enable distribute/download or not.",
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
						"Distribute"
					],
					"operation": [
						"Releases Update Details"
					]
				}
			}
		},
		{
			"displayName": "Release Notes",
			"name": "release_notes",
			"type": "string",
			"default": "",
			"description": "Release notes for this release.",
			"routing": {
				"send": {
					"property": "release_notes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Update Details"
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
						"Distribute"
					],
					"operation": [
						"Releases Update Details"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/releases/{release_id}/groups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Add Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "Release ID",
			"name": "release_id",
			"required": true,
			"description": "The ID of the release",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Add Distribution Group"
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
						"Distribute"
					],
					"operation": [
						"Releases Add Distribution Group"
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
						"Distribute"
					],
					"operation": [
						"Releases Add Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "Mandatory Update",
			"name": "mandatory_update",
			"type": "boolean",
			"default": true,
			"description": "Flag to mark the release for the provided destinations as mandatory",
			"routing": {
				"send": {
					"property": "mandatory_update",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Add Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "Notify Testers",
			"name": "notify_testers",
			"type": "boolean",
			"default": true,
			"description": "Flag to enable or disable notifications to testers",
			"routing": {
				"send": {
					"property": "notify_testers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Add Distribution Group"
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
						"Distribute"
					],
					"operation": [
						"Releases Add Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/releases/{release_id}/groups/{group_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Delete Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "Release ID",
			"name": "release_id",
			"required": true,
			"description": "The ID of the release",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Delete Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "group_id",
			"required": true,
			"description": "The id of the distribution group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Delete Distribution Group"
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
						"Distribute"
					],
					"operation": [
						"Releases Delete Distribution Group"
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
						"Distribute"
					],
					"operation": [
						"Releases Delete Distribution Group"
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
						"Distribute"
					],
					"operation": [
						"Releases Delete Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "PUT /v0.1/apps/{owner_name}/{app_name}/releases/{release_id}/groups/{group_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Put Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "Release ID",
			"name": "release_id",
			"required": true,
			"description": "The ID of the release",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Put Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "group_id",
			"required": true,
			"description": "The id of the releases destination",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Put Distribution Group"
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
						"Distribute"
					],
					"operation": [
						"Releases Put Distribution Group"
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
						"Distribute"
					],
					"operation": [
						"Releases Put Distribution Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Mandatory Update",
			"name": "mandatory_update",
			"type": "boolean",
			"default": true,
			"description": "Whether a release is mandatory for the given destination",
			"routing": {
				"send": {
					"property": "mandatory_update",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Put Distribution Group"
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
						"Distribute"
					],
					"operation": [
						"Releases Put Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/releases/{release_id}/provisioning_profile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Provisioning Profile"
					]
				}
			}
		},
		{
			"displayName": "Release ID",
			"name": "release_id",
			"required": true,
			"description": "The release_id",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Provisioning Profile"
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
						"Distribute"
					],
					"operation": [
						"Provisioning Profile"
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
						"Distribute"
					],
					"operation": [
						"Provisioning Profile"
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
						"Distribute"
					],
					"operation": [
						"Provisioning Profile"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/releases/{release_id}/stores",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Add Store"
					]
				}
			}
		},
		{
			"displayName": "Release ID",
			"name": "release_id",
			"required": true,
			"description": "The ID of the release",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Add Store"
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
						"Distribute"
					],
					"operation": [
						"Releases Add Store"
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
						"Distribute"
					],
					"operation": [
						"Releases Add Store"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "Unique id of the release destination",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Add Store"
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
						"Distribute"
					],
					"operation": [
						"Releases Add Store"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/releases/{release_id}/stores/{store_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Delete Distribution Store"
					]
				}
			}
		},
		{
			"displayName": "Release ID",
			"name": "release_id",
			"required": true,
			"description": "The ID of the release",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Delete Distribution Store"
					]
				}
			}
		},
		{
			"displayName": "Store ID",
			"name": "store_id",
			"required": true,
			"description": "The id of the distribution store",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Delete Distribution Store"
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
						"Distribute"
					],
					"operation": [
						"Releases Delete Distribution Store"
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
						"Distribute"
					],
					"operation": [
						"Releases Delete Distribution Store"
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
						"Distribute"
					],
					"operation": [
						"Releases Delete Distribution Store"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/releases/{release_id}/testers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Add Testers"
					]
				}
			}
		},
		{
			"displayName": "Release ID",
			"name": "release_id",
			"required": true,
			"description": "The ID of the release",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Add Testers"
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
						"Distribute"
					],
					"operation": [
						"Releases Add Testers"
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
						"Distribute"
					],
					"operation": [
						"Releases Add Testers"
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
			"description": "Tester's email address",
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
						"Distribute"
					],
					"operation": [
						"Releases Add Testers"
					]
				}
			}
		},
		{
			"displayName": "Mandatory Update",
			"name": "mandatory_update",
			"type": "boolean",
			"default": true,
			"description": "Flag to mark the release for the provided destinations as mandatory",
			"routing": {
				"send": {
					"property": "mandatory_update",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Add Testers"
					]
				}
			}
		},
		{
			"displayName": "Notify Testers",
			"name": "notify_testers",
			"type": "boolean",
			"default": true,
			"description": "Flag to enable or disable notifications to testers",
			"routing": {
				"send": {
					"property": "notify_testers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Add Testers"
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
						"Distribute"
					],
					"operation": [
						"Releases Add Testers"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/releases/{release_id}/testers/{tester_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Delete Distribution Tester"
					]
				}
			}
		},
		{
			"displayName": "Release ID",
			"name": "release_id",
			"required": true,
			"description": "The ID of the release",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Delete Distribution Tester"
					]
				}
			}
		},
		{
			"displayName": "Tester ID",
			"name": "tester_id",
			"required": true,
			"description": "The id of the tester",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Delete Distribution Tester"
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
						"Distribute"
					],
					"operation": [
						"Releases Delete Distribution Tester"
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
						"Distribute"
					],
					"operation": [
						"Releases Delete Distribution Tester"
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
						"Distribute"
					],
					"operation": [
						"Releases Delete Distribution Tester"
					]
				}
			}
		},
		{
			"displayName": "PUT /v0.1/apps/{owner_name}/{app_name}/releases/{release_id}/testers/{tester_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Put Distribution Tester"
					]
				}
			}
		},
		{
			"displayName": "Release ID",
			"name": "release_id",
			"required": true,
			"description": "The ID of the release",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Put Distribution Tester"
					]
				}
			}
		},
		{
			"displayName": "Tester ID",
			"name": "tester_id",
			"required": true,
			"description": "The id of the tester",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Put Distribution Tester"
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
						"Distribute"
					],
					"operation": [
						"Releases Put Distribution Tester"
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
						"Distribute"
					],
					"operation": [
						"Releases Put Distribution Tester"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Mandatory Update",
			"name": "mandatory_update",
			"type": "boolean",
			"default": true,
			"description": "Whether a release is mandatory for the given destination",
			"routing": {
				"send": {
					"property": "mandatory_update",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Put Distribution Tester"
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
						"Distribute"
					],
					"operation": [
						"Releases Put Distribution Tester"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/releases/{release_id}/update_devices/{resign_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Devices Get Release Update Devices Status"
					]
				}
			}
		},
		{
			"displayName": "Release ID",
			"name": "release_id",
			"required": true,
			"description": "The ID of the release.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Devices Get Release Update Devices Status"
					]
				}
			}
		},
		{
			"displayName": "Resign ID",
			"name": "resign_id",
			"required": true,
			"description": "The ID of the resign operation.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Devices Get Release Update Devices Status"
					]
				}
			}
		},
		{
			"displayName": "Include Provisioning Profile",
			"name": "include_provisioning_profile",
			"description": "A boolean value that indicates if the provisioning profile should be return in addition to the status. When set to true, the provisioning profile will be returned only when status is 'complete' or 'preparing_for_testers'.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "include_provisioning_profile",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Devices Get Release Update Devices Status"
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
						"Distribute"
					],
					"operation": [
						"Devices Get Release Update Devices Status"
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
						"Distribute"
					],
					"operation": [
						"Devices Get Release Update Devices Status"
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
						"Distribute"
					],
					"operation": [
						"Devices Get Release Update Devices Status"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/store_service_status",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Store Notifications Get Notification By App ID"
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
						"Distribute"
					],
					"operation": [
						"Store Notifications Get Notification By App ID"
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
						"Distribute"
					],
					"operation": [
						"Store Notifications Get Notification By App ID"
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
						"Distribute"
					],
					"operation": [
						"Store Notifications Get Notification By App ID"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/testers/{tester_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Delete Tester From Destinations"
					]
				}
			}
		},
		{
			"displayName": "Tester ID",
			"name": "tester_id",
			"required": true,
			"description": "The id of the tester",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Delete Tester From Destinations"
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
						"Distribute"
					],
					"operation": [
						"Releases Delete Tester From Destinations"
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
						"Distribute"
					],
					"operation": [
						"Releases Delete Tester From Destinations"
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
						"Distribute"
					],
					"operation": [
						"Releases Delete Tester From Destinations"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/uploads/releases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Create Release Upload"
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
						"Distribute"
					],
					"operation": [
						"Releases Create Release Upload"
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
						"Distribute"
					],
					"operation": [
						"Releases Create Release Upload"
					]
				}
			}
		},
		{
			"displayName": "Build Number",
			"name": "build_number",
			"type": "string",
			"default": "",
			"description": "User defined build number",
			"routing": {
				"send": {
					"property": "build_number",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Create Release Upload"
					]
				}
			}
		},
		{
			"displayName": "Build Version",
			"name": "build_version",
			"type": "string",
			"default": "",
			"description": "User defined build version",
			"routing": {
				"send": {
					"property": "build_version",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Create Release Upload"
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
						"Distribute"
					],
					"operation": [
						"Releases Create Release Upload"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/uploads/releases/{upload_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Release Upload Status"
					]
				}
			}
		},
		{
			"displayName": "Upload ID",
			"name": "upload_id",
			"required": true,
			"description": "The ID of the release upload",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Release Upload Status"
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
						"Distribute"
					],
					"operation": [
						"Releases Get Release Upload Status"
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
						"Distribute"
					],
					"operation": [
						"Releases Get Release Upload Status"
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
						"Distribute"
					],
					"operation": [
						"Releases Get Release Upload Status"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v0.1/apps/{owner_name}/{app_name}/uploads/releases/{upload_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Update Release Upload Status"
					]
				}
			}
		},
		{
			"displayName": "Upload ID",
			"name": "upload_id",
			"required": true,
			"description": "The ID of the release upload",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Update Release Upload Status"
					]
				}
			}
		},
		{
			"displayName": "Extract",
			"name": "extract",
			"description": "A flag that indicates to extract release or not, true by default",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "extract",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Update Release Upload Status"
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
						"Distribute"
					],
					"operation": [
						"Releases Update Release Upload Status"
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
						"Distribute"
					],
					"operation": [
						"Releases Update Release Upload Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Upload Status",
			"name": "upload_status",
			"type": "options",
			"default": "uploadFinished",
			"description": "The new status of the release upload",
			"options": [
				{
					"name": "Upload Finished",
					"value": "uploadFinished"
				},
				{
					"name": "Upload Canceled",
					"value": "uploadCanceled"
				}
			],
			"routing": {
				"send": {
					"property": "upload_status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Update Release Upload Status"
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
						"Distribute"
					],
					"operation": [
						"Releases Update Release Upload Status"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/public/apps/{app_id}/releases/{release_id}/ios_manifest",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Ios Manifest"
					]
				}
			}
		},
		{
			"displayName": "App ID",
			"name": "app_id",
			"required": true,
			"description": "The ID of the application",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Ios Manifest"
					]
				}
			}
		},
		{
			"displayName": "Release ID",
			"name": "release_id",
			"required": true,
			"description": "The release_id",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Ios Manifest"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "token",
			"required": true,
			"description": "A hash that authorizes the download if it matches the release info.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "token",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Ios Manifest"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/public/apps/{owner_name}/{app_name}/install_analytics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Distibution Releases Install Analytics"
					]
				}
			}
		},
		{
			"displayName": "Owner Name",
			"name": "owner_name",
			"required": true,
			"description": "The name of the app owner",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Distibution Releases Install Analytics"
					]
				}
			}
		},
		{
			"displayName": "App Name",
			"name": "app_name",
			"required": true,
			"description": "The name of the app",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Distibution Releases Install Analytics"
					]
				}
			}
		},
		{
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
						"Distribute"
					],
					"operation": [
						"Distibution Releases Install Analytics"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/public/sdk/apps/{app_secret}/distribution_groups/{distribution_group_id}/releases/latest",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Latest By Public Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "App Secret",
			"name": "app_secret",
			"required": true,
			"description": "The secret of the target application",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Latest By Public Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "Distribution Group ID",
			"name": "distribution_group_id",
			"required": true,
			"description": "the id for destination",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Latest By Public Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "Is Install Page",
			"name": "is_install_page",
			"description": "The check if the request is from Install page",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "is_install_page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Latest By Public Distribution Group"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/public/sdk/apps/{app_secret}/releases/{release_hash}/public_distribution_groups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Public Groups For Release By Hash"
					]
				}
			}
		},
		{
			"displayName": "App Secret",
			"name": "app_secret",
			"required": true,
			"description": "The secret of the target application",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Public Groups For Release By Hash"
					]
				}
			}
		},
		{
			"displayName": "Release Hash",
			"name": "release_hash",
			"required": true,
			"description": "The hash of the release",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Public Groups For Release By Hash"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/public/sparkle/apps/{app_secret}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Sparkle Feed"
					]
				}
			}
		},
		{
			"displayName": "App Secret",
			"name": "app_secret",
			"required": true,
			"description": "The secret of the application.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Sparkle Feed"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/sdk/apps/{app_secret}/releases/private/latest",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Latest Private Release"
					]
				}
			}
		},
		{
			"displayName": "App Secret",
			"name": "app_secret",
			"required": true,
			"description": "The secret of the target application",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Latest Private Release"
					]
				}
			}
		},
		{
			"displayName": "Udid",
			"name": "udid",
			"description": "When passing `udid` in the query string, a provisioning check for the given device ID will be done. Will be ignored for non-iOS platforms.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "udid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Latest Private Release"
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
						"Distribute"
					],
					"operation": [
						"Releases Get Latest Private Release"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/sdk/apps/{app_secret}/releases/{release_hash}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Latest By Hash"
					]
				}
			}
		},
		{
			"displayName": "App Secret",
			"name": "app_secret",
			"required": true,
			"description": "The secret of the target application",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Latest By Hash"
					]
				}
			}
		},
		{
			"displayName": "Release Hash",
			"name": "release_hash",
			"required": true,
			"description": "The hash of the release or 'latest' to get the latest release from all the distribution groups assigned to the current user.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Latest By Hash"
					]
				}
			}
		},
		{
			"displayName": "Udid",
			"name": "udid",
			"description": "When passing `udid` in the query string, a provisioning check for the given device ID will be done. Will be ignored for non-iOS platforms.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "udid",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Releases Get Latest By Hash"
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
						"Distribute"
					],
					"operation": [
						"Releases Get Latest By Hash"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/user/devices",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Devices User Devices List"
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
						"Distribute"
					],
					"operation": [
						"Devices User Devices List"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/user/devices/{device_udid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Devices Remove User Device"
					]
				}
			}
		},
		{
			"displayName": "Device Udid",
			"name": "device_udid",
			"required": true,
			"description": "The UDID of the device",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Devices Remove User Device"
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
						"Distribute"
					],
					"operation": [
						"Devices Remove User Device"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/user/devices/{device_udid}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Devices Device Details"
					]
				}
			}
		},
		{
			"displayName": "Device Udid",
			"name": "device_udid",
			"required": true,
			"description": "The UDID of the device",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Devices Device Details"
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
						"Distribute"
					],
					"operation": [
						"Devices Device Details"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/users/{user_id}/devices/register",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Devices Register User For Device"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "user_id",
			"required": true,
			"description": "The ID of the user",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Devices Register User For Device"
					]
				}
			}
		},
		{
			"displayName": "Imei",
			"name": "imei",
			"type": "string",
			"default": "",
			"description": "The device's International Mobile Equipment Identity number. Always empty or undefined at present.",
			"routing": {
				"send": {
					"property": "imei",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Devices Register User For Device"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Model",
			"name": "model",
			"type": "string",
			"default": "",
			"description": "The model identifier of the device, in the format iDeviceM,N",
			"routing": {
				"send": {
					"property": "model",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Devices Register User For Device"
					]
				}
			}
		},
		{
			"displayName": "Os Build",
			"name": "os_build",
			"type": "string",
			"default": "",
			"description": "The build number of the last known OS version running on the device",
			"routing": {
				"send": {
					"property": "os_build",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Devices Register User For Device"
					]
				}
			}
		},
		{
			"displayName": "Os Version",
			"name": "os_version",
			"type": "string",
			"default": "",
			"description": "The last known OS version running on the device",
			"routing": {
				"send": {
					"property": "os_version",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Devices Register User For Device"
					]
				}
			}
		},
		{
			"displayName": "Owner ID",
			"name": "owner_id",
			"type": "string",
			"default": "",
			"description": "The user ID of the device owner.",
			"routing": {
				"send": {
					"property": "owner_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Devices Register User For Device"
					]
				}
			}
		},
		{
			"displayName": "Serial",
			"name": "serial",
			"type": "string",
			"default": "",
			"description": "The device's serial number. Always empty or undefined at present.",
			"routing": {
				"send": {
					"property": "serial",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Devices Register User For Device"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Udid",
			"name": "udid",
			"type": "string",
			"default": "",
			"description": "The Unique Device IDentifier of the device",
			"routing": {
				"send": {
					"property": "udid",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Distribute"
					],
					"operation": [
						"Devices Register User For Device"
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
						"Distribute"
					],
					"operation": [
						"Devices Register User For Device"
					]
				}
			}
		},
];
