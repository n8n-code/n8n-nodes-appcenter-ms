import type { INodeProperties } from 'n8n-workflow';

export const accountDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					]
				}
			},
			"options": [
				{
					"name": "Organizations List Administered",
					"value": "Organizations List Administered",
					"action": "Organizations List Administered",
					"description": "Returns a list organizations in which the requesting user is an admin",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/administeredOrgs"
						}
					}
				},
				{
					"name": "User API Tokens List",
					"value": "User API Tokens List",
					"action": "User API Tokens List",
					"description": "Returns api tokens for the authenticated user",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/api_tokens"
						}
					}
				},
				{
					"name": "User API Tokens New",
					"value": "User API Tokens New",
					"action": "User API Tokens New",
					"description": "Creates a new User API token",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/api_tokens"
						}
					}
				},
				{
					"name": "User API Tokens Delete",
					"value": "User API Tokens Delete",
					"action": "User API Tokens Delete",
					"description": "Delete the user api_token object with the specific id",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/api_tokens/{{$parameter[\"api_token_id\"]}}"
						}
					}
				},
				{
					"name": "Apps List",
					"value": "Apps List",
					"action": "Apps List",
					"description": "Returns a list of apps",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps"
						}
					}
				},
				{
					"name": "Apps Create",
					"value": "Apps Create",
					"action": "Apps Create",
					"description": "Creates a new app and returns it to the caller",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps"
						}
					}
				},
				{
					"name": "Apps Delete",
					"value": "Apps Delete",
					"action": "Apps Delete",
					"description": "Delete an app",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}"
						}
					}
				},
				{
					"name": "Apps Get",
					"value": "Apps Get",
					"action": "Apps Get",
					"description": "Return a specific app with the given app name which belongs to the given owner.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}"
						}
					}
				},
				{
					"name": "Apps Update",
					"value": "Apps Update",
					"action": "Apps Update",
					"description": "Partially updates a single app",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}"
						}
					}
				},
				{
					"name": "App API Tokens List",
					"value": "App API Tokens List",
					"action": "App API Tokens List",
					"description": "Returns App API tokens for the app",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/api_tokens"
						}
					}
				},
				{
					"name": "App API Tokens New",
					"value": "App API Tokens New",
					"action": "App API Tokens New",
					"description": "Creates a new App API token",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/api_tokens"
						}
					}
				},
				{
					"name": "App API Tokens Delete",
					"value": "App API Tokens Delete",
					"action": "App API Tokens Delete",
					"description": "Delete the App Api Token object with the specific ID",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/api_tokens/{{$parameter[\"api_token_id\"]}}"
						}
					}
				},
				{
					"name": "Apps Delete Avatar",
					"value": "Apps Delete Avatar",
					"action": "Apps Delete Avatar",
					"description": "Deletes the uploaded app avatar",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/avatar"
						}
					}
				},
				{
					"name": "Apps Update Avatar",
					"value": "Apps Update Avatar",
					"action": "Apps Update Avatar",
					"description": "Sets the app avatar",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/avatar"
						}
					}
				},
				{
					"name": "Azure Subscription List For App",
					"value": "Azure Subscription List For App",
					"action": "Azure Subscription List For App",
					"description": "Returns a list of azure subscriptions for the app",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/azure_subscriptions"
						}
					}
				},
				{
					"name": "Azure Subscription Link For App",
					"value": "Azure Subscription Link For App",
					"action": "Azure Subscription Link For App",
					"description": "Link azure subscription to an app",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/azure_subscriptions"
						}
					}
				},
				{
					"name": "Azure Subscription Delete For App",
					"value": "Azure Subscription Delete For App",
					"action": "Azure Subscription Delete For App",
					"description": "Delete the azure subscriptions for the app",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/azure_subscriptions/{{$parameter[\"azure_subscription_id\"]}}"
						}
					}
				},
				{
					"name": "Distribution Groups List",
					"value": "Distribution Groups List",
					"action": "Distribution Groups List",
					"description": "Returns a list of distribution groups in the app specified",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/distribution_groups"
						}
					}
				},
				{
					"name": "Distribution Groups Create",
					"value": "Distribution Groups Create",
					"action": "Distribution Groups Create",
					"description": "Creates a new distribution group and returns it to the caller",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/distribution_groups"
						}
					}
				},
				{
					"name": "Distribution Groups Delete",
					"value": "Distribution Groups Delete",
					"action": "Distribution Groups Delete",
					"description": "Deletes a distribution group",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/distribution_groups/{{$parameter[\"distribution_group_name\"]}}"
						}
					}
				},
				{
					"name": "Distribution Groups Get",
					"value": "Distribution Groups Get",
					"action": "Distribution Groups Get",
					"description": "Returns a single distribution group for a given distribution group name",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/distribution_groups/{{$parameter[\"distribution_group_name\"]}}"
						}
					}
				},
				{
					"name": "Distribution Groups Update",
					"value": "Distribution Groups Update",
					"action": "Distribution Groups Update",
					"description": "Updates the attributes of distribution group",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/distribution_groups/{{$parameter[\"distribution_group_name\"]}}"
						}
					}
				},
				{
					"name": "Distribution Groups List Users",
					"value": "Distribution Groups List Users",
					"action": "Distribution Groups List Users",
					"description": "Returns a list of member details in the distribution group specified",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/distribution_groups/{{$parameter[\"distribution_group_name\"]}}/members"
						}
					}
				},
				{
					"name": "Distribution Groups Add User",
					"value": "Distribution Groups Add User",
					"action": "Distribution Groups Add User",
					"description": "Adds the members to the specified distribution group",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/distribution_groups/{{$parameter[\"distribution_group_name\"]}}/members"
						}
					}
				},
				{
					"name": "Distribution Groups Remove User",
					"value": "Distribution Groups Remove User",
					"action": "Distribution Groups Remove User",
					"description": "Remove the users from the distribution group",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/distribution_groups/{{$parameter[\"distribution_group_name\"]}}/members/bulk_delete"
						}
					}
				},
				{
					"name": "Distribution Groups Resend Invite",
					"value": "Distribution Groups Resend Invite",
					"action": "Distribution Groups Resend Invite",
					"description": "Resend distribution group app invite notification to previously invited testers",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/distribution_groups/{{$parameter[\"distribution_group_name\"]}}/resend_invite"
						}
					}
				},
				{
					"name": "App Invitations List",
					"value": "App Invitations List",
					"action": "App Invitations List",
					"description": "Gets the pending invitations for the app",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/invitations"
						}
					}
				},
				{
					"name": "App Invitations Create",
					"value": "App Invitations Create",
					"action": "App Invitations Create",
					"description": "Invites a new or existing user to an app",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/invitations"
						}
					}
				},
				{
					"name": "App Invitations Delete",
					"value": "App Invitations Delete",
					"action": "App Invitations Delete",
					"description": "Removes a user's invitation to an app",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/invitations/{{$parameter[\"user_email\"]}}"
						}
					}
				},
				{
					"name": "App Invitations Update Permissions",
					"value": "App Invitations Update Permissions",
					"action": "App Invitations Update Permissions",
					"description": "Update pending invitation permission",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/invitations/{{$parameter[\"user_email\"]}}"
						}
					}
				},
				{
					"name": "Apps Get Teams",
					"value": "Apps Get Teams",
					"action": "Apps Get Teams",
					"description": "Returns the details of all teams that have access to the app.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/teams"
						}
					}
				},
				{
					"name": "Apps List Testers",
					"value": "Apps List Testers",
					"action": "Apps List Testers",
					"description": "Returns the testers associated with the app specified with the given app name which belongs to the given owner.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/testers"
						}
					}
				},
				{
					"name": "Apps Transfer Ownership",
					"value": "Apps Transfer Ownership",
					"action": "Apps Transfer Ownership",
					"description": "Transfers ownership of an app to a different user or organization",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/transfer/{{$parameter[\"destination_owner_name\"]}}"
						}
					}
				},
				{
					"name": "Apps Transfer To Org",
					"value": "Apps Transfer To Org",
					"action": "Apps Transfer To Org",
					"description": "Transfers ownership of an app to a new organization",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/transfer_to_org"
						}
					}
				},
				{
					"name": "Users List",
					"value": "Users List",
					"action": "Users List",
					"description": "Returns the users associated with the app specified with the given app name which belongs to the given owner.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/users"
						}
					}
				},
				{
					"name": "Apps Remove User",
					"value": "Apps Remove User",
					"action": "Apps Remove User",
					"description": "Removes the user from the app",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/users/{{$parameter[\"user_email\"]}}"
						}
					}
				},
				{
					"name": "Apps Update User Permissions",
					"value": "Apps Update User Permissions",
					"action": "Apps Update User Permissions",
					"description": "Update user permission for the app",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v0.1/apps/{{$parameter[\"owner_name\"]}}/{{$parameter[\"app_name\"]}}/users/{{$parameter[\"user_email\"]}}"
						}
					}
				},
				{
					"name": "Azure Subscription List For User",
					"value": "Azure Subscription List For User",
					"action": "Azure Subscription List For User",
					"description": "Returns a list of azure subscriptions for the user",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/azure_subscriptions"
						}
					}
				},
				{
					"name": "Invitations Sent",
					"value": "Invitations Sent",
					"action": "Invitations Sent",
					"description": "Returns all invitations sent by the caller",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/invitations/sent"
						}
					}
				},
				{
					"name": "Organizations List",
					"value": "Organizations List",
					"action": "Organizations List",
					"description": "Returns a list of organizations the requesting user has access to",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/orgs"
						}
					}
				},
				{
					"name": "Organizations Create Or Update",
					"value": "Organizations Create Or Update",
					"action": "Organizations Create Or Update",
					"description": "Creates a new organization and returns it to the caller",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/orgs"
						}
					}
				},
				{
					"name": "Organizations Delete",
					"value": "Organizations Delete",
					"action": "Organizations Delete",
					"description": "Deletes a single organization",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}"
						}
					}
				},
				{
					"name": "Organizations Get",
					"value": "Organizations Get",
					"action": "Organizations Get",
					"description": "Returns the details of a single organization",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}"
						}
					}
				},
				{
					"name": "Organizations Update",
					"value": "Organizations Update",
					"action": "Organizations Update",
					"description": "Returns a list of organizations the requesting user has access to",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}"
						}
					}
				},
				{
					"name": "Apps List For Org",
					"value": "Apps List For Org",
					"action": "Apps List For Org",
					"description": "Returns a list of apps for the organization",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/apps"
						}
					}
				},
				{
					"name": "Apps Create For Org",
					"value": "Apps Create For Org",
					"action": "Apps Create For Org",
					"description": "Creates a new app for the organization and returns it to the caller",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/apps"
						}
					}
				},
				{
					"name": "Organization Delete Avatar",
					"value": "Organization Delete Avatar",
					"action": "Organization Delete Avatar",
					"description": "Deletes the uploaded organization avatar",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/avatar"
						}
					}
				},
				{
					"name": "Organization Update Avatar",
					"value": "Organization Update Avatar",
					"action": "Organization Update Avatar",
					"description": "Sets the organization avatar",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/avatar"
						}
					}
				},
				{
					"name": "Azure Subscription List For Org",
					"value": "Azure Subscription List For Org",
					"action": "Azure Subscription List For Org",
					"description": "Returns a list of azure subscriptions for the organization",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/azure_subscriptions"
						}
					}
				},
				{
					"name": "Distribution Groups List For Org",
					"value": "Distribution Groups List For Org",
					"action": "Distribution Groups List For Org",
					"description": "Returns a list of distribution groups in the org specified",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/distribution_groups"
						}
					}
				},
				{
					"name": "Distribution Groups Create For Org",
					"value": "Distribution Groups Create For Org",
					"action": "Distribution Groups Create For Org",
					"description": "Creates a disribution goup which can be shared across apps under an organization",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/distribution_groups"
						}
					}
				},
				{
					"name": "Distribution Groups Delete For Org",
					"value": "Distribution Groups Delete For Org",
					"action": "Distribution Groups Delete For Org",
					"description": "Deletes a single distribution group from an org with a given distribution group name",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/distribution_groups/{{$parameter[\"distribution_group_name\"]}}"
						}
					}
				},
				{
					"name": "Distribution Groups Get For Org",
					"value": "Distribution Groups Get For Org",
					"action": "Distribution Groups Get For Org",
					"description": "Returns a single distribution group in org for a given distribution group name",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/distribution_groups/{{$parameter[\"distribution_group_name\"]}}"
						}
					}
				},
				{
					"name": "Distribution Groups Patch For Org",
					"value": "Distribution Groups Patch For Org",
					"action": "Distribution Groups Patch For Org",
					"description": "Update one given distribution group name in an org",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/distribution_groups/{{$parameter[\"distribution_group_name\"]}}"
						}
					}
				},
				{
					"name": "Distribution Groups Get Apps",
					"value": "Distribution Groups Get Apps",
					"action": "Distribution Groups Get Apps",
					"description": "Get apps from a distribution group in an org",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/distribution_groups/{{$parameter[\"distribution_group_name\"]}}/apps"
						}
					}
				},
				{
					"name": "Distribution Groups Add Apps",
					"value": "Distribution Groups Add Apps",
					"action": "Distribution Groups Add Apps",
					"description": "Add apps to distribution group in an org",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/distribution_groups/{{$parameter[\"distribution_group_name\"]}}/apps"
						}
					}
				},
				{
					"name": "Distribution Groups Bulk Delete Apps",
					"value": "Distribution Groups Bulk Delete Apps",
					"action": "Distribution Groups Bulk Delete Apps",
					"description": "Delete apps from distribution group in an org",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/distribution_groups/{{$parameter[\"distribution_group_name\"]}}/apps/bulk_delete"
						}
					}
				},
				{
					"name": "Distribution Groups List Users For Org",
					"value": "Distribution Groups List Users For Org",
					"action": "Distribution Groups List Users For Org",
					"description": "Returns a list of member in the distribution group specified",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/distribution_groups/{{$parameter[\"distribution_group_name\"]}}/members"
						}
					}
				},
				{
					"name": "Distribution Groups Add Users For Org",
					"value": "Distribution Groups Add Users For Org",
					"action": "Distribution Groups Add Users For Org",
					"description": "Accepts an array of user email addresses to get added to the specified group",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/distribution_groups/{{$parameter[\"distribution_group_name\"]}}/members"
						}
					}
				},
				{
					"name": "Distribution Groups Bulk Delete Users",
					"value": "Distribution Groups Bulk Delete Users",
					"action": "Distribution Groups Bulk Delete Users",
					"description": "Delete testers from distribution group in an org",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/distribution_groups/{{$parameter[\"distribution_group_name\"]}}/members/bulk_delete"
						}
					}
				},
				{
					"name": "Distribution Groups Resend Shared Invite",
					"value": "Distribution Groups Resend Shared Invite",
					"action": "Distribution Groups Resend Shared Invite",
					"description": "Resend shared distribution group invite notification to previously invited testers",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/distribution_groups/{{$parameter[\"distribution_group_name\"]}}/resend_invite"
						}
					}
				},
				{
					"name": "Distribution Groups Details For Org",
					"value": "Distribution Groups Details For Org",
					"action": "Distribution Groups Details For Org",
					"description": "Returns a list of distribution groups with details for an organization",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/distribution_groups_details"
						}
					}
				},
				{
					"name": "Org Invitations Delete",
					"value": "Org Invitations Delete",
					"action": "Org Invitations Delete",
					"description": "Removes a user's invitation to an organization",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/invitations"
						}
					}
				},
				{
					"name": "Org Invitations List Pending",
					"value": "Org Invitations List Pending",
					"action": "Org Invitations List Pending",
					"description": "Gets the pending invitations for the organization",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/invitations"
						}
					}
				},
				{
					"name": "Org Invitations Create",
					"value": "Org Invitations Create",
					"action": "Org Invitations Create",
					"description": "Invites a new or existing user to an organization",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/invitations"
						}
					}
				},
				{
					"name": "Org Invitations Update",
					"value": "Org Invitations Update",
					"action": "Org Invitations Update",
					"description": "Allows the role of an invited user to be changed",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/invitations/{{$parameter[\"email\"]}}"
						}
					}
				},
				{
					"name": "Org Invitations Send New Invitation",
					"value": "Org Invitations Send New Invitation",
					"action": "Org Invitations Send New Invitation",
					"description": "Cancels an existing organization invitation for the user and sends a new one",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/invitations/{{$parameter[\"email\"]}}/resend"
						}
					}
				},
				{
					"name": "Org Invitations",
					"value": "Org Invitations",
					"action": "Org Invitations",
					"description": "Removes a user's invitation to an organization",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/invitations/{{$parameter[\"email\"]}}/revoke"
						}
					}
				},
				{
					"name": "Teams List All",
					"value": "Teams List All",
					"action": "Teams List All",
					"description": "Returns the list of all teams in this org",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/teams"
						}
					}
				},
				{
					"name": "Teams Create Team",
					"value": "Teams Create Team",
					"action": "Teams Create Team",
					"description": "Creates a team and returns it",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/teams"
						}
					}
				},
				{
					"name": "Teams Delete",
					"value": "Teams Delete",
					"action": "Teams Delete",
					"description": "Deletes a single team",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/teams/{{$parameter[\"team_name\"]}}"
						}
					}
				},
				{
					"name": "Teams Get Team",
					"value": "Teams Get Team",
					"action": "Teams Get Team",
					"description": "Returns the details of a single team",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/teams/{{$parameter[\"team_name\"]}}"
						}
					}
				},
				{
					"name": "Teams Update",
					"value": "Teams Update",
					"action": "Teams Update",
					"description": "Updates a single team",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/teams/{{$parameter[\"team_name\"]}}"
						}
					}
				},
				{
					"name": "Teams List Apps",
					"value": "Teams List Apps",
					"action": "Teams List Apps",
					"description": "Returns the apps a team has access to",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/teams/{{$parameter[\"team_name\"]}}/apps"
						}
					}
				},
				{
					"name": "Teams Add App",
					"value": "Teams Add App",
					"action": "Teams Add App",
					"description": "Adds an app to a team",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/teams/{{$parameter[\"team_name\"]}}/apps"
						}
					}
				},
				{
					"name": "Teams Remove App",
					"value": "Teams Remove App",
					"action": "Teams Remove App",
					"description": "Removes an app from a team",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/teams/{{$parameter[\"team_name\"]}}/apps/{{$parameter[\"app_name\"]}}"
						}
					}
				},
				{
					"name": "Teams Update Permissions",
					"value": "Teams Update Permissions",
					"action": "Teams Update Permissions",
					"description": "Updates the permissions the team has to the app",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/teams/{{$parameter[\"team_name\"]}}/apps/{{$parameter[\"app_name\"]}}"
						}
					}
				},
				{
					"name": "Teams Get Users",
					"value": "Teams Get Users",
					"action": "Teams Get Users",
					"description": "Returns the users of a team which is owned by an organization",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/teams/{{$parameter[\"team_name\"]}}/users"
						}
					}
				},
				{
					"name": "Teams Add User",
					"value": "Teams Add User",
					"action": "Teams Add User",
					"description": "Adds a new user to a team that is owned by an organization",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/teams/{{$parameter[\"team_name\"]}}/users"
						}
					}
				},
				{
					"name": "Teams Remove User",
					"value": "Teams Remove User",
					"action": "Teams Remove User",
					"description": "Removes a user from a team that is owned by an organization",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/teams/{{$parameter[\"team_name\"]}}/users/{{$parameter[\"user_name\"]}}"
						}
					}
				},
				{
					"name": "Distribution Groups List All Testers For Org",
					"value": "Distribution Groups List All Testers For Org",
					"action": "Distribution Groups List All Testers For Org",
					"description": "Returns a unique list of users including the whole organization members plus testers in any shared group of that org",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/testers"
						}
					}
				},
				{
					"name": "Users List For Org",
					"value": "Users List For Org",
					"action": "Users List For Org",
					"description": "Returns a list of users that belong to an organization",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/users"
						}
					}
				},
				{
					"name": "Users Remove From Org",
					"value": "Users Remove From Org",
					"action": "Users Remove From Org",
					"description": "Removes a user from an organization.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/users/{{$parameter[\"user_name\"]}}"
						}
					}
				},
				{
					"name": "Users Get For Org",
					"value": "Users Get For Org",
					"action": "Users Get For Org",
					"description": "Get a user information from an organization by name - if there is explicit permission return it, if not if not return highest implicit permission",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/users/{{$parameter[\"user_name\"]}}"
						}
					}
				},
				{
					"name": "Users Update Org Role",
					"value": "Users Update Org Role",
					"action": "Users Update Org Role",
					"description": "Updates the given organization user",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/users/{{$parameter[\"user_name\"]}}"
						}
					}
				},
				{
					"name": "Apps Get For Org User",
					"value": "Apps Get For Org User",
					"action": "Apps Get For Org User",
					"description": "Get a user apps information from an organization by name",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/orgs/{{$parameter[\"org_name\"]}}/users/{{$parameter[\"user_name\"]}}/apps"
						}
					}
				},
				{
					"name": "Users Get",
					"value": "Users Get",
					"action": "Users Get",
					"description": "Returns the user profile data",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/user"
						}
					}
				},
				{
					"name": "Users Update",
					"value": "Users Update",
					"action": "Users Update",
					"description": "Updates the user profile and returns the updated user data",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/v0.1/user"
						}
					}
				},
				{
					"name": "Sharedconnection Connections",
					"value": "Sharedconnection Connections",
					"action": "Sharedconnection Connections",
					"description": "Gets all service connections of the service type for GDPR export.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/user/export/serviceConnections"
						}
					}
				},
				{
					"name": "App Invitations Accept",
					"value": "App Invitations Accept",
					"action": "App Invitations Accept",
					"description": "Accepts a pending invitation for the specified user",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/user/invitations/apps/{{$parameter[\"invitation_token\"]}}/accept"
						}
					}
				},
				{
					"name": "App Invitations Reject",
					"value": "App Invitations Reject",
					"action": "App Invitations Reject",
					"description": "Rejects a pending invitation for the specified user",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/user/invitations/apps/{{$parameter[\"invitation_token\"]}}/reject"
						}
					}
				},
				{
					"name": "Distribution Group Invitations Accept All",
					"value": "Distribution Group Invitations Accept All",
					"action": "Distribution Group Invitations Accept All",
					"description": "Accepts all pending invitations to distribution groups for the specified user",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/user/invitations/distribution_groups/accept"
						}
					}
				},
				{
					"name": "Org Invitations Accept",
					"value": "Org Invitations Accept",
					"action": "Org Invitations Accept",
					"description": "Accepts a pending organization invitation for the specified user",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/user/invitations/orgs/{{$parameter[\"invitation_token\"]}}/accept"
						}
					}
				},
				{
					"name": "Org Invitations Reject",
					"value": "Org Invitations Reject",
					"action": "Org Invitations Reject",
					"description": "Rejects a pending organization invitation",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v0.1/user/invitations/orgs/{{$parameter[\"invitation_token\"]}}/reject"
						}
					}
				},
				{
					"name": "Users Get User Metadata",
					"value": "Users Get User Metadata",
					"action": "Users Get User Metadata",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v0.1/user/metadata/optimizely"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v0.1/administeredOrgs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Organizations List Administered"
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
						"Account"
					],
					"operation": [
						"Organizations List Administered"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/api_tokens",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"User API Tokens List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basic",
			"type": "string",
			"default": "",
			"description": "HTTP Basic Authentication",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"User API Tokens List"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/api_tokens",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"User API Tokens New"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the token",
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
						"Account"
					],
					"operation": [
						"User API Tokens New"
					]
				}
			}
		},
		{
			"displayName": "Scope",
			"name": "scope",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The scope for this token.",
			"routing": {
				"send": {
					"property": "scope",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"User API Tokens New"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basic",
			"type": "string",
			"default": "",
			"description": "HTTP Basic Authentication",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"User API Tokens New"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/api_tokens/{api_token_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"User API Tokens Delete"
					]
				}
			}
		},
		{
			"displayName": "API Token ID",
			"name": "api_token_id",
			"required": true,
			"description": "The unique ID (UUID) of the api token",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"User API Tokens Delete"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basic",
			"type": "string",
			"default": "",
			"description": "HTTP Basic Authentication",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"User API Tokens Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps List"
					]
				}
			}
		},
		{
			"displayName": "Order By",
			"name": "%24orderBy",
			"description": "The name of the attribute by which to order the response by. By default, apps are in order of creation. All results are ordered in ascending order.",
			"default": "display_name",
			"type": "options",
			"options": [
				{
					"name": "Display Name",
					"value": "display_name"
				},
				{
					"name": "Name",
					"value": "name"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "$orderBy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps List"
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
						"Account"
					],
					"operation": [
						"Apps List"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Create"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "A short text describing the app",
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
						"Account"
					],
					"operation": [
						"Apps Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Display Name",
			"name": "display_name",
			"type": "string",
			"default": "",
			"description": "The descriptive name of the app. This can contain any characters",
			"routing": {
				"send": {
					"property": "display_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Create"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the app used in URLs",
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
						"Account"
					],
					"operation": [
						"Apps Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Os",
			"name": "os",
			"type": "options",
			"default": "Android",
			"description": "The OS the app will be running on",
			"options": [
				{
					"name": "Android",
					"value": "Android"
				},
				{
					"name": "I OS",
					"value": "iOS"
				},
				{
					"name": "Mac OS",
					"value": "macOS"
				},
				{
					"name": "Tizen",
					"value": "Tizen"
				},
				{
					"name": "Tv OS",
					"value": "tvOS"
				},
				{
					"name": "Windows",
					"value": "Windows"
				},
				{
					"name": "Linux",
					"value": "Linux"
				},
				{
					"name": "Custom",
					"value": "Custom"
				}
			],
			"routing": {
				"send": {
					"property": "os",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Platform",
			"name": "platform",
			"type": "options",
			"default": "Java",
			"description": "The platform of the app",
			"options": [
				{
					"name": "Java",
					"value": "Java"
				},
				{
					"name": "Objective C Swift",
					"value": "Objective-C-Swift"
				},
				{
					"name": "UWP",
					"value": "UWP"
				},
				{
					"name": "Cordova",
					"value": "Cordova"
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
					"name": "Unity",
					"value": "Unity"
				},
				{
					"name": "Electron",
					"value": "Electron"
				},
				{
					"name": "WPF",
					"value": "WPF"
				},
				{
					"name": "Win Forms",
					"value": "WinForms"
				},
				{
					"name": "Custom",
					"value": "Custom"
				}
			],
			"routing": {
				"send": {
					"property": "platform",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Create"
					]
				}
			}
		},
		{
			"displayName": "Release Type",
			"name": "release_type",
			"type": "string",
			"default": "",
			"description": "A one-word descriptive release-type value that starts with a capital letter but is otherwise lowercase",
			"routing": {
				"send": {
					"property": "release_type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Create"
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
						"Account"
					],
					"operation": [
						"Apps Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Delete"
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
						"Account"
					],
					"operation": [
						"Apps Delete"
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
						"Account"
					],
					"operation": [
						"Apps Delete"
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
						"Account"
					],
					"operation": [
						"Apps Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Get"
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
						"Account"
					],
					"operation": [
						"Apps Get"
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
						"Account"
					],
					"operation": [
						"Apps Get"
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
						"Account"
					],
					"operation": [
						"Apps Get"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v0.1/apps/{owner_name}/{app_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Update"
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
						"Account"
					],
					"operation": [
						"Apps Update"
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
						"Account"
					],
					"operation": [
						"Apps Update"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "A short text describing the app",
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
						"Account"
					],
					"operation": [
						"Apps Update"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "display_name",
			"type": "string",
			"default": "",
			"description": "The display name of the app",
			"routing": {
				"send": {
					"property": "display_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Update"
					]
				}
			}
		},
		{
			"displayName": "Icon Asset ID",
			"name": "icon_asset_id",
			"type": "string",
			"default": "",
			"description": "The uuid for the icon's asset id from ACFUS",
			"routing": {
				"send": {
					"property": "icon_asset_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Update"
					]
				}
			}
		},
		{
			"displayName": "Icon URL",
			"name": "icon_url",
			"type": "string",
			"default": "",
			"description": "The string representation of the URL pointing to the app's icon",
			"routing": {
				"send": {
					"property": "icon_url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Update"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the app used in URLs",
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
						"Account"
					],
					"operation": [
						"Apps Update"
					]
				}
			}
		},
		{
			"displayName": "Release Type",
			"name": "release_type",
			"type": "string",
			"default": "",
			"description": "A one-word descriptive release type value that starts with a capital letter but is otherwise lowercase",
			"routing": {
				"send": {
					"property": "release_type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Update"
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
						"Account"
					],
					"operation": [
						"Apps Update"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/api_tokens",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"App API Tokens List"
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
						"Account"
					],
					"operation": [
						"App API Tokens List"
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
						"Account"
					],
					"operation": [
						"App API Tokens List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basic",
			"type": "string",
			"default": "",
			"description": "HTTP Basic Authentication",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"App API Tokens List"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/api_tokens",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"App API Tokens New"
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
						"Account"
					],
					"operation": [
						"App API Tokens New"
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
						"Account"
					],
					"operation": [
						"App API Tokens New"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the token",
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
						"Account"
					],
					"operation": [
						"App API Tokens New"
					]
				}
			}
		},
		{
			"displayName": "Scope",
			"name": "scope",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The scope for this token.",
			"routing": {
				"send": {
					"property": "scope",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"App API Tokens New"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basic",
			"type": "string",
			"default": "",
			"description": "HTTP Basic Authentication",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"App API Tokens New"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/api_tokens/{api_token_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"App API Tokens Delete"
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
						"Account"
					],
					"operation": [
						"App API Tokens Delete"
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
						"Account"
					],
					"operation": [
						"App API Tokens Delete"
					]
				}
			}
		},
		{
			"displayName": "API Token ID",
			"name": "api_token_id",
			"required": true,
			"description": "The unique ID (UUID) of the api token",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"App API Tokens Delete"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basic",
			"type": "string",
			"default": "",
			"description": "HTTP Basic Authentication",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"App API Tokens Delete"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/avatar",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Delete Avatar"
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
						"Account"
					],
					"operation": [
						"Apps Delete Avatar"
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
						"Account"
					],
					"operation": [
						"Apps Delete Avatar"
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
						"Account"
					],
					"operation": [
						"Apps Delete Avatar"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/avatar",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Update Avatar"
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
						"Account"
					],
					"operation": [
						"Apps Update Avatar"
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
						"Account"
					],
					"operation": [
						"Apps Update Avatar"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/avatar<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Update Avatar"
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
						"Account"
					],
					"operation": [
						"Apps Update Avatar"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/azure_subscriptions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Azure Subscription List For App"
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
						"Account"
					],
					"operation": [
						"Azure Subscription List For App"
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
						"Account"
					],
					"operation": [
						"Azure Subscription List For App"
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
						"Account"
					],
					"operation": [
						"Azure Subscription List For App"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/azure_subscriptions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Azure Subscription Link For App"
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
						"Account"
					],
					"operation": [
						"Azure Subscription Link For App"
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
						"Account"
					],
					"operation": [
						"Azure Subscription Link For App"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Subscription ID",
			"name": "subscription_id",
			"type": "string",
			"default": "",
			"description": "The azure subscription id",
			"routing": {
				"send": {
					"property": "subscription_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Azure Subscription Link For App"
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
						"Account"
					],
					"operation": [
						"Azure Subscription Link For App"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/azure_subscriptions/{azure_subscription_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Azure Subscription Delete For App"
					]
				}
			}
		},
		{
			"displayName": "Azure Subscription ID",
			"name": "azure_subscription_id",
			"required": true,
			"description": "The unique ID (UUID) of the azure subscription",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Azure Subscription Delete For App"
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
						"Account"
					],
					"operation": [
						"Azure Subscription Delete For App"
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
						"Account"
					],
					"operation": [
						"Azure Subscription Delete For App"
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
						"Account"
					],
					"operation": [
						"Azure Subscription Delete For App"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/distribution_groups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups List"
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
						"Account"
					],
					"operation": [
						"Distribution Groups List"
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
						"Account"
					],
					"operation": [
						"Distribution Groups List"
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
						"Account"
					],
					"operation": [
						"Distribution Groups List"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/distribution_groups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Create"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Create"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Create"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "display_name",
			"type": "string",
			"default": "",
			"description": "The display name of the distribution group. If not specified, the name will be used.",
			"routing": {
				"send": {
					"property": "display_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Create"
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
			"description": "The name of the distribution group",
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
						"Account"
					],
					"operation": [
						"Distribution Groups Create"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/distribution_groups/{distribution_group_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Delete"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Delete"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Delete"
					]
				}
			}
		},
		{
			"displayName": "Distribution Group Name",
			"name": "distribution_group_name",
			"required": true,
			"description": "The name of the distribution group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Delete"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/distribution_groups/{distribution_group_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Get"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Get"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Get"
					]
				}
			}
		},
		{
			"displayName": "Distribution Group Name",
			"name": "distribution_group_name",
			"required": true,
			"description": "The name of the distribution group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Get"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Get"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v0.1/apps/{owner_name}/{app_name}/distribution_groups/{distribution_group_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Update"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Update"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Update"
					]
				}
			}
		},
		{
			"displayName": "Distribution Group Name",
			"name": "distribution_group_name",
			"required": true,
			"description": "The name of the distribution group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Update"
					]
				}
			}
		},
		{
			"displayName": "Is Public",
			"name": "is_public",
			"type": "boolean",
			"default": true,
			"description": "Whether the distribution group is public",
			"routing": {
				"send": {
					"property": "is_public",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Update"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the distribution group",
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
						"Account"
					],
					"operation": [
						"Distribution Groups Update"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Update"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/distribution_groups/{distribution_group_name}/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups List Users"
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
						"Account"
					],
					"operation": [
						"Distribution Groups List Users"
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
						"Account"
					],
					"operation": [
						"Distribution Groups List Users"
					]
				}
			}
		},
		{
			"displayName": "Distribution Group Name",
			"name": "distribution_group_name",
			"required": true,
			"description": "The name of the distribution group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups List Users"
					]
				}
			}
		},
		{
			"displayName": "Exclude Pending Invitations",
			"name": "exclude_pending_invitations",
			"description": "Whether to exclude pending invitations in the response",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "exclude_pending_invitations",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups List Users"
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
						"Account"
					],
					"operation": [
						"Distribution Groups List Users"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/distribution_groups/{distribution_group_name}/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Add User"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Add User"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Add User"
					]
				}
			}
		},
		{
			"displayName": "Distribution Group Name",
			"name": "distribution_group_name",
			"required": true,
			"description": "The name of the distribution group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Add User"
					]
				}
			}
		},
		{
			"displayName": "User Emails",
			"name": "user_emails",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of emails of the users",
			"routing": {
				"send": {
					"property": "user_emails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Add User"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Add User"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/distribution_groups/{distribution_group_name}/members/bulk_delete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Remove User"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Remove User"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Remove User"
					]
				}
			}
		},
		{
			"displayName": "Distribution Group Name",
			"name": "distribution_group_name",
			"required": true,
			"description": "The name of the distribution group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Remove User"
					]
				}
			}
		},
		{
			"displayName": "User Emails",
			"name": "user_emails",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of emails of the users",
			"routing": {
				"send": {
					"property": "user_emails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Remove User"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Remove User"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/distribution_groups/{distribution_group_name}/resend_invite",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Resend Invite"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Resend Invite"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Resend Invite"
					]
				}
			}
		},
		{
			"displayName": "Distribution Group Name",
			"name": "distribution_group_name",
			"required": true,
			"description": "The name of the distribution group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Resend Invite"
					]
				}
			}
		},
		{
			"displayName": "User Emails",
			"name": "user_emails",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of emails of the users",
			"routing": {
				"send": {
					"property": "user_emails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Resend Invite"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Resend Invite"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/invitations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"App Invitations List"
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
						"Account"
					],
					"operation": [
						"App Invitations List"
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
						"Account"
					],
					"operation": [
						"App Invitations List"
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
						"Account"
					],
					"operation": [
						"App Invitations List"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/invitations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"App Invitations Create"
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
						"Account"
					],
					"operation": [
						"App Invitations Create"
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
						"Account"
					],
					"operation": [
						"App Invitations Create"
					]
				}
			}
		},
		{
			"displayName": "Role",
			"name": "role",
			"type": "options",
			"default": "admin",
			"description": "The user's role",
			"options": [
				{
					"name": "Admin",
					"value": "admin"
				},
				{
					"name": "Collaborator",
					"value": "collaborator"
				},
				{
					"name": "Member",
					"value": "member"
				}
			],
			"routing": {
				"send": {
					"property": "role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"App Invitations Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Email",
			"name": "user_email",
			"type": "string",
			"default": "",
			"description": "The user's email address",
			"routing": {
				"send": {
					"property": "user_email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"App Invitations Create"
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
						"Account"
					],
					"operation": [
						"App Invitations Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/invitations/{user_email}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"App Invitations Delete"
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
						"Account"
					],
					"operation": [
						"App Invitations Delete"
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
						"Account"
					],
					"operation": [
						"App Invitations Delete"
					]
				}
			}
		},
		{
			"displayName": "User Email",
			"name": "user_email",
			"required": true,
			"description": "The email of the user to invite",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"App Invitations Delete"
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
						"Account"
					],
					"operation": [
						"App Invitations Delete"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v0.1/apps/{owner_name}/{app_name}/invitations/{user_email}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"App Invitations Update Permissions"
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
						"Account"
					],
					"operation": [
						"App Invitations Update Permissions"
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
						"Account"
					],
					"operation": [
						"App Invitations Update Permissions"
					]
				}
			}
		},
		{
			"displayName": "User Email",
			"name": "user_email",
			"required": true,
			"description": "The email of the user to invite",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"App Invitations Update Permissions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Permissions",
			"name": "permissions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The permissions the user has for the app in the invitation",
			"routing": {
				"send": {
					"property": "permissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"App Invitations Update Permissions"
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
						"Account"
					],
					"operation": [
						"App Invitations Update Permissions"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/teams",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Get Teams"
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
						"Account"
					],
					"operation": [
						"Apps Get Teams"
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
						"Account"
					],
					"operation": [
						"Apps Get Teams"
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
						"Account"
					],
					"operation": [
						"Apps Get Teams"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/testers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps List Testers"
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
						"Account"
					],
					"operation": [
						"Apps List Testers"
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
						"Account"
					],
					"operation": [
						"Apps List Testers"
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
						"Account"
					],
					"operation": [
						"Apps List Testers"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/transfer/{destination_owner_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Transfer Ownership"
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
						"Account"
					],
					"operation": [
						"Apps Transfer Ownership"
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
						"Account"
					],
					"operation": [
						"Apps Transfer Ownership"
					]
				}
			}
		},
		{
			"displayName": "Destination Owner Name",
			"name": "destination_owner_name",
			"required": true,
			"description": "The name of the owner (user or organization) to which the app is being transferred",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Transfer Ownership"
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
						"Account"
					],
					"operation": [
						"Apps Transfer Ownership"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/apps/{owner_name}/{app_name}/transfer_to_org",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Transfer To Org"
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
						"Account"
					],
					"operation": [
						"Apps Transfer To Org"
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
						"Account"
					],
					"operation": [
						"Apps Transfer To Org"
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
						"Account"
					],
					"operation": [
						"Apps Transfer To Org"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/apps/{owner_name}/{app_name}/users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Users List"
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
						"Account"
					],
					"operation": [
						"Users List"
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
						"Account"
					],
					"operation": [
						"Users List"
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
						"Account"
					],
					"operation": [
						"Users List"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/apps/{owner_name}/{app_name}/users/{user_email}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Remove User"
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
						"Account"
					],
					"operation": [
						"Apps Remove User"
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
						"Account"
					],
					"operation": [
						"Apps Remove User"
					]
				}
			}
		},
		{
			"displayName": "User Email",
			"name": "user_email",
			"required": true,
			"description": "The user email of the user to delete",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Remove User"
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
						"Account"
					],
					"operation": [
						"Apps Remove User"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v0.1/apps/{owner_name}/{app_name}/users/{user_email}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Update User Permissions"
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
						"Account"
					],
					"operation": [
						"Apps Update User Permissions"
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
						"Account"
					],
					"operation": [
						"Apps Update User Permissions"
					]
				}
			}
		},
		{
			"displayName": "User Email",
			"name": "user_email",
			"required": true,
			"description": "The user email of the user to patch",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Update User Permissions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Permissions",
			"name": "permissions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The permissions the user has for the app",
			"routing": {
				"send": {
					"property": "permissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Update User Permissions"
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
						"Account"
					],
					"operation": [
						"Apps Update User Permissions"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/azure_subscriptions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Azure Subscription List For User"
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
						"Account"
					],
					"operation": [
						"Azure Subscription List For User"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/invitations/sent",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Invitations Sent"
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
						"Account"
					],
					"operation": [
						"Invitations Sent"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/orgs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Organizations List"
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
						"Account"
					],
					"operation": [
						"Organizations List"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/orgs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Organizations Create Or Update"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "display_name",
			"type": "string",
			"default": "",
			"description": "The display name of the organization",
			"routing": {
				"send": {
					"property": "display_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Organizations Create Or Update"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the organization used in URLs",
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
						"Account"
					],
					"operation": [
						"Organizations Create Or Update"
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
						"Account"
					],
					"operation": [
						"Organizations Create Or Update"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/orgs/{org_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Organizations Delete"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Organizations Delete"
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
						"Account"
					],
					"operation": [
						"Organizations Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/orgs/{org_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Organizations Get"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Organizations Get"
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
						"Account"
					],
					"operation": [
						"Organizations Get"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v0.1/orgs/{org_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Organizations Update"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Organizations Update"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "display_name",
			"type": "string",
			"default": "",
			"description": "The full (friendly) name of the organization.",
			"routing": {
				"send": {
					"property": "display_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Organizations Update"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the organization used in URLs",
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
						"Account"
					],
					"operation": [
						"Organizations Update"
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
						"Account"
					],
					"operation": [
						"Organizations Update"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/orgs/{org_name}/apps",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps List For Org"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps List For Org"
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
						"Account"
					],
					"operation": [
						"Apps List For Org"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/orgs/{org_name}/apps",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Create For Org"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Create For Org"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "A short text describing the app",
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
						"Account"
					],
					"operation": [
						"Apps Create For Org"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Display Name",
			"name": "display_name",
			"type": "string",
			"default": "",
			"description": "The descriptive name of the app. This can contain any characters",
			"routing": {
				"send": {
					"property": "display_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Create For Org"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the app used in URLs",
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
						"Account"
					],
					"operation": [
						"Apps Create For Org"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Os",
			"name": "os",
			"type": "options",
			"default": "Android",
			"description": "The OS the app will be running on",
			"options": [
				{
					"name": "Android",
					"value": "Android"
				},
				{
					"name": "I OS",
					"value": "iOS"
				},
				{
					"name": "Mac OS",
					"value": "macOS"
				},
				{
					"name": "Tizen",
					"value": "Tizen"
				},
				{
					"name": "Tv OS",
					"value": "tvOS"
				},
				{
					"name": "Windows",
					"value": "Windows"
				},
				{
					"name": "Linux",
					"value": "Linux"
				},
				{
					"name": "Custom",
					"value": "Custom"
				}
			],
			"routing": {
				"send": {
					"property": "os",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Create For Org"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Platform",
			"name": "platform",
			"type": "options",
			"default": "Java",
			"description": "The platform of the app",
			"options": [
				{
					"name": "Java",
					"value": "Java"
				},
				{
					"name": "Objective C Swift",
					"value": "Objective-C-Swift"
				},
				{
					"name": "UWP",
					"value": "UWP"
				},
				{
					"name": "Cordova",
					"value": "Cordova"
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
					"name": "Unity",
					"value": "Unity"
				},
				{
					"name": "Electron",
					"value": "Electron"
				},
				{
					"name": "WPF",
					"value": "WPF"
				},
				{
					"name": "Win Forms",
					"value": "WinForms"
				},
				{
					"name": "Custom",
					"value": "Custom"
				}
			],
			"routing": {
				"send": {
					"property": "platform",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Create For Org"
					]
				}
			}
		},
		{
			"displayName": "Release Type",
			"name": "release_type",
			"type": "string",
			"default": "",
			"description": "A one-word descriptive release-type value that starts with a capital letter but is otherwise lowercase",
			"routing": {
				"send": {
					"property": "release_type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Create For Org"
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
						"Account"
					],
					"operation": [
						"Apps Create For Org"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/orgs/{org_name}/avatar",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Organization Delete Avatar"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Organization Delete Avatar"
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
						"Account"
					],
					"operation": [
						"Organization Delete Avatar"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/orgs/{org_name}/avatar",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Organization Update Avatar"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Organization Update Avatar"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/orgs/{org_name}/avatar<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Organization Update Avatar"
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
						"Account"
					],
					"operation": [
						"Organization Update Avatar"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/orgs/{org_name}/azure_subscriptions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Azure Subscription List For Org"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Azure Subscription List For Org"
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
						"Account"
					],
					"operation": [
						"Azure Subscription List For Org"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/orgs/{org_name}/distribution_groups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups List For Org"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups List For Org"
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
						"Account"
					],
					"operation": [
						"Distribution Groups List For Org"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/orgs/{org_name}/distribution_groups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Create For Org"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Create For Org"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "display_name",
			"type": "string",
			"default": "",
			"description": "The display name of the distribution group. If not specified, the name will be used.",
			"routing": {
				"send": {
					"property": "display_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Create For Org"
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
			"description": "The name of the distribution group",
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
						"Account"
					],
					"operation": [
						"Distribution Groups Create For Org"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Create For Org"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/orgs/{org_name}/distribution_groups/{distribution_group_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Delete For Org"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Delete For Org"
					]
				}
			}
		},
		{
			"displayName": "Distribution Group Name",
			"name": "distribution_group_name",
			"required": true,
			"description": "The name of the distribution group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Delete For Org"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Delete For Org"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/orgs/{org_name}/distribution_groups/{distribution_group_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Get For Org"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Get For Org"
					]
				}
			}
		},
		{
			"displayName": "Distribution Group Name",
			"name": "distribution_group_name",
			"required": true,
			"description": "The name of the distribution group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Get For Org"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Get For Org"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v0.1/orgs/{org_name}/distribution_groups/{distribution_group_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Patch For Org"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Patch For Org"
					]
				}
			}
		},
		{
			"displayName": "Distribution Group Name",
			"name": "distribution_group_name",
			"required": true,
			"description": "The name of the distribution group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Patch For Org"
					]
				}
			}
		},
		{
			"displayName": "Is Public",
			"name": "is_public",
			"type": "boolean",
			"default": true,
			"description": "Whether the distribution group is public",
			"routing": {
				"send": {
					"property": "is_public",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Patch For Org"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the distribution group",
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
						"Account"
					],
					"operation": [
						"Distribution Groups Patch For Org"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Patch For Org"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/orgs/{org_name}/distribution_groups/{distribution_group_name}/apps",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Get Apps"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Get Apps"
					]
				}
			}
		},
		{
			"displayName": "Distribution Group Name",
			"name": "distribution_group_name",
			"required": true,
			"description": "The name of the distribution group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Get Apps"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Get Apps"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/orgs/{org_name}/distribution_groups/{distribution_group_name}/apps",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Add Apps"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Add Apps"
					]
				}
			}
		},
		{
			"displayName": "Distribution Group Name",
			"name": "distribution_group_name",
			"required": true,
			"description": "The name of the distribution group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Add Apps"
					]
				}
			}
		},
		{
			"displayName": "Apps",
			"name": "apps",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "The list of apps to add to distribution group",
			"routing": {
				"send": {
					"property": "apps",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Add Apps"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Add Apps"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/orgs/{org_name}/distribution_groups/{distribution_group_name}/apps/bulk_delete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Bulk Delete Apps"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Bulk Delete Apps"
					]
				}
			}
		},
		{
			"displayName": "Distribution Group Name",
			"name": "distribution_group_name",
			"required": true,
			"description": "The name of the distribution group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Bulk Delete Apps"
					]
				}
			}
		},
		{
			"displayName": "Apps",
			"name": "apps",
			"type": "json",
			"default": "[\n  {}\n]",
			"description": "The list of apps to delete from the distribution group",
			"routing": {
				"send": {
					"property": "apps",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Bulk Delete Apps"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Bulk Delete Apps"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/orgs/{org_name}/distribution_groups/{distribution_group_name}/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups List Users For Org"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups List Users For Org"
					]
				}
			}
		},
		{
			"displayName": "Distribution Group Name",
			"name": "distribution_group_name",
			"required": true,
			"description": "The name of the distribution group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups List Users For Org"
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
						"Account"
					],
					"operation": [
						"Distribution Groups List Users For Org"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/orgs/{org_name}/distribution_groups/{distribution_group_name}/members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Add Users For Org"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Add Users For Org"
					]
				}
			}
		},
		{
			"displayName": "Distribution Group Name",
			"name": "distribution_group_name",
			"required": true,
			"description": "The name of the distribution group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Add Users For Org"
					]
				}
			}
		},
		{
			"displayName": "User Emails",
			"name": "user_emails",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of emails of the users",
			"routing": {
				"send": {
					"property": "user_emails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Add Users For Org"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Add Users For Org"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/orgs/{org_name}/distribution_groups/{distribution_group_name}/members/bulk_delete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Bulk Delete Users"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Bulk Delete Users"
					]
				}
			}
		},
		{
			"displayName": "Distribution Group Name",
			"name": "distribution_group_name",
			"required": true,
			"description": "The name of the distribution group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Bulk Delete Users"
					]
				}
			}
		},
		{
			"displayName": "User Emails",
			"name": "user_emails",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of emails of the users",
			"routing": {
				"send": {
					"property": "user_emails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Bulk Delete Users"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Bulk Delete Users"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/orgs/{org_name}/distribution_groups/{distribution_group_name}/resend_invite",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Resend Shared Invite"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Resend Shared Invite"
					]
				}
			}
		},
		{
			"displayName": "Distribution Group Name",
			"name": "distribution_group_name",
			"required": true,
			"description": "The name of the distribution group",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Resend Shared Invite"
					]
				}
			}
		},
		{
			"displayName": "User Emails",
			"name": "user_emails",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of emails of the users",
			"routing": {
				"send": {
					"property": "user_emails",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Resend Shared Invite"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Resend Shared Invite"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/orgs/{org_name}/distribution_groups_details",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Details For Org"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Details For Org"
					]
				}
			}
		},
		{
			"displayName": "Apps Limit",
			"name": "apps_limit",
			"description": "The max number of apps to include in the response",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "apps_limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups Details For Org"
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
						"Account"
					],
					"operation": [
						"Distribution Groups Details For Org"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/orgs/{org_name}/invitations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Org Invitations Delete"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Org Invitations Delete"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Email",
			"name": "user_email",
			"type": "string",
			"default": "",
			"description": "The user's email address",
			"routing": {
				"send": {
					"property": "user_email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Org Invitations Delete"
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
						"Account"
					],
					"operation": [
						"Org Invitations Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/orgs/{org_name}/invitations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Org Invitations List Pending"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Org Invitations List Pending"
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
						"Account"
					],
					"operation": [
						"Org Invitations List Pending"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/orgs/{org_name}/invitations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Org Invitations Create"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Org Invitations Create"
					]
				}
			}
		},
		{
			"displayName": "Role",
			"name": "role",
			"type": "options",
			"default": "admin",
			"description": "The user's role",
			"options": [
				{
					"name": "Admin",
					"value": "admin"
				},
				{
					"name": "Collaborator",
					"value": "collaborator"
				},
				{
					"name": "Member",
					"value": "member"
				}
			],
			"routing": {
				"send": {
					"property": "role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Org Invitations Create"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Email",
			"name": "user_email",
			"type": "string",
			"default": "",
			"description": "The user's email address",
			"routing": {
				"send": {
					"property": "user_email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Org Invitations Create"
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
						"Account"
					],
					"operation": [
						"Org Invitations Create"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v0.1/orgs/{org_name}/invitations/{email}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Org Invitations Update"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Org Invitations Update"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"required": true,
			"description": "The email address of the user to send the password reset mail to.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Org Invitations Update"
					]
				}
			}
		},
		{
			"displayName": "Role",
			"name": "role",
			"type": "options",
			"default": "admin",
			"description": "The user's role in the organizatiion",
			"options": [
				{
					"name": "Admin",
					"value": "admin"
				},
				{
					"name": "Collaborator",
					"value": "collaborator"
				},
				{
					"name": "Member",
					"value": "member"
				}
			],
			"routing": {
				"send": {
					"property": "role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Org Invitations Update"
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
						"Account"
					],
					"operation": [
						"Org Invitations Update"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/orgs/{org_name}/invitations/{email}/resend",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Org Invitations Send New Invitation"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Org Invitations Send New Invitation"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"required": true,
			"description": "The email address of the user to send the password reset mail to.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Org Invitations Send New Invitation"
					]
				}
			}
		},
		{
			"displayName": "Role",
			"name": "role",
			"type": "options",
			"default": "admin",
			"description": "The role of the user to be added",
			"options": [
				{
					"name": "Admin",
					"value": "admin"
				},
				{
					"name": "Collaborator",
					"value": "collaborator"
				},
				{
					"name": "Member",
					"value": "member"
				}
			],
			"routing": {
				"send": {
					"property": "role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Org Invitations Send New Invitation"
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
						"Account"
					],
					"operation": [
						"Org Invitations Send New Invitation"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/orgs/{org_name}/invitations/{email}/revoke",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Org Invitations"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Org Invitations"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"required": true,
			"description": "The email address of the user to send the password reset mail to.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Org Invitations"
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
						"Account"
					],
					"operation": [
						"Org Invitations"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/orgs/{org_name}/teams",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams List All"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams List All"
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
						"Account"
					],
					"operation": [
						"Teams List All"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/orgs/{org_name}/teams",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Create Team"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Create Team"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"description": "The description of the team",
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
						"Account"
					],
					"operation": [
						"Teams Create Team"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Display Name",
			"name": "display_name",
			"type": "string",
			"default": "",
			"description": "The display name of the team",
			"routing": {
				"send": {
					"property": "display_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Create Team"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name of the team",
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
						"Account"
					],
					"operation": [
						"Teams Create Team"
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
						"Account"
					],
					"operation": [
						"Teams Create Team"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/orgs/{org_name}/teams/{team_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Delete"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Delete"
					]
				}
			}
		},
		{
			"displayName": "Team Name",
			"name": "team_name",
			"required": true,
			"description": "The team's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Delete"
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
						"Account"
					],
					"operation": [
						"Teams Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/orgs/{org_name}/teams/{team_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Get Team"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Get Team"
					]
				}
			}
		},
		{
			"displayName": "Team Name",
			"name": "team_name",
			"required": true,
			"description": "The team's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Get Team"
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
						"Account"
					],
					"operation": [
						"Teams Get Team"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v0.1/orgs/{org_name}/teams/{team_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Update"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Update"
					]
				}
			}
		},
		{
			"displayName": "Team Name",
			"name": "team_name",
			"required": true,
			"description": "The team's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Update"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Display Name",
			"name": "display_name",
			"type": "string",
			"default": "",
			"description": "The new display name of the team",
			"routing": {
				"send": {
					"property": "display_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Update"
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
						"Account"
					],
					"operation": [
						"Teams Update"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/orgs/{org_name}/teams/{team_name}/apps",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams List Apps"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams List Apps"
					]
				}
			}
		},
		{
			"displayName": "Team Name",
			"name": "team_name",
			"required": true,
			"description": "The team's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams List Apps"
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
						"Account"
					],
					"operation": [
						"Teams List Apps"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/orgs/{org_name}/teams/{team_name}/apps",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Add App"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Add App"
					]
				}
			}
		},
		{
			"displayName": "Team Name",
			"name": "team_name",
			"required": true,
			"description": "The team's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Add App"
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
			"description": "The name of the app to be added to the distribution group",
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
						"Account"
					],
					"operation": [
						"Teams Add App"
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
						"Account"
					],
					"operation": [
						"Teams Add App"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/orgs/{org_name}/teams/{team_name}/apps/{app_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Remove App"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Remove App"
					]
				}
			}
		},
		{
			"displayName": "Team Name",
			"name": "team_name",
			"required": true,
			"description": "The team's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Remove App"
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
						"Account"
					],
					"operation": [
						"Teams Remove App"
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
						"Account"
					],
					"operation": [
						"Teams Remove App"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v0.1/orgs/{org_name}/teams/{team_name}/apps/{app_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Update Permissions"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Update Permissions"
					]
				}
			}
		},
		{
			"displayName": "Team Name",
			"name": "team_name",
			"required": true,
			"description": "The team's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Update Permissions"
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
						"Account"
					],
					"operation": [
						"Teams Update Permissions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Permissions",
			"name": "permissions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The permissions all members of the team have on the app",
			"routing": {
				"send": {
					"property": "permissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Update Permissions"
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
						"Account"
					],
					"operation": [
						"Teams Update Permissions"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/orgs/{org_name}/teams/{team_name}/users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Get Users"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Get Users"
					]
				}
			}
		},
		{
			"displayName": "Team Name",
			"name": "team_name",
			"required": true,
			"description": "The team's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Get Users"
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
						"Account"
					],
					"operation": [
						"Teams Get Users"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/orgs/{org_name}/teams/{team_name}/users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Add User"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Add User"
					]
				}
			}
		},
		{
			"displayName": "Team Name",
			"name": "team_name",
			"required": true,
			"description": "The team's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Add User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Email",
			"name": "user_email",
			"type": "string",
			"default": "",
			"description": "The user's email address",
			"routing": {
				"send": {
					"property": "user_email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Add User"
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
						"Account"
					],
					"operation": [
						"Teams Add User"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/orgs/{org_name}/teams/{team_name}/users/{user_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Remove User"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Remove User"
					]
				}
			}
		},
		{
			"displayName": "Team Name",
			"name": "team_name",
			"required": true,
			"description": "The team's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Remove User"
					]
				}
			}
		},
		{
			"displayName": "User Name",
			"name": "user_name",
			"required": true,
			"description": "The slug name of the user",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Teams Remove User"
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
						"Account"
					],
					"operation": [
						"Teams Remove User"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/orgs/{org_name}/testers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups List All Testers For Org"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Groups List All Testers For Org"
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
						"Account"
					],
					"operation": [
						"Distribution Groups List All Testers For Org"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/orgs/{org_name}/users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Users List For Org"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Users List For Org"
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
						"Account"
					],
					"operation": [
						"Users List For Org"
					]
				}
			}
		},
		{
			"displayName": "DELETE /v0.1/orgs/{org_name}/users/{user_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Users Remove From Org"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Users Remove From Org"
					]
				}
			}
		},
		{
			"displayName": "User Name",
			"name": "user_name",
			"required": true,
			"description": "The slug name of the user",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Users Remove From Org"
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
						"Account"
					],
					"operation": [
						"Users Remove From Org"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/orgs/{org_name}/users/{user_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Users Get For Org"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Users Get For Org"
					]
				}
			}
		},
		{
			"displayName": "User Name",
			"name": "user_name",
			"required": true,
			"description": "The slug name of the user",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Users Get For Org"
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
						"Account"
					],
					"operation": [
						"Users Get For Org"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v0.1/orgs/{org_name}/users/{user_name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Users Update Org Role"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Users Update Org Role"
					]
				}
			}
		},
		{
			"displayName": "User Name",
			"name": "user_name",
			"required": true,
			"description": "The slug name of the user",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Users Update Org Role"
					]
				}
			}
		},
		{
			"displayName": "Role",
			"name": "role",
			"type": "options",
			"default": "admin",
			"description": "The user's role in the organizatiion",
			"options": [
				{
					"name": "Admin",
					"value": "admin"
				},
				{
					"name": "Collaborator",
					"value": "collaborator"
				},
				{
					"name": "Member",
					"value": "member"
				}
			],
			"routing": {
				"send": {
					"property": "role",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Users Update Org Role"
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
						"Account"
					],
					"operation": [
						"Users Update Org Role"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/orgs/{org_name}/users/{user_name}/apps",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Get For Org User"
					]
				}
			}
		},
		{
			"displayName": "Org Name",
			"name": "org_name",
			"required": true,
			"description": "The organization's name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Get For Org User"
					]
				}
			}
		},
		{
			"displayName": "User Name",
			"name": "user_name",
			"required": true,
			"description": "The slug name of the user",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Apps Get For Org User"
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
						"Account"
					],
					"operation": [
						"Apps Get For Org User"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/user",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Users Get"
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
						"Account"
					],
					"operation": [
						"Users Get"
					]
				}
			}
		},
		{
			"displayName": "PATCH /v0.1/user",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Users Update"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "display_name",
			"type": "string",
			"default": "",
			"description": "The full name of the user. Might for example be first and last name",
			"routing": {
				"send": {
					"property": "display_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Users Update"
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
						"Account"
					],
					"operation": [
						"Users Update"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/user/export/serviceConnections",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Sharedconnection Connections"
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
						"Account"
					],
					"operation": [
						"Sharedconnection Connections"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/user/invitations/apps/{invitation_token}/accept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"App Invitations Accept"
					]
				}
			}
		},
		{
			"displayName": "Invitation Token",
			"name": "invitation_token",
			"required": true,
			"description": "The app invitation token that was sent to the user",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"App Invitations Accept"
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
						"Account"
					],
					"operation": [
						"App Invitations Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/user/invitations/apps/{invitation_token}/reject",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"App Invitations Reject"
					]
				}
			}
		},
		{
			"displayName": "Invitation Token",
			"name": "invitation_token",
			"required": true,
			"description": "The app invitation token that was sent to the user",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"App Invitations Reject"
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
						"Account"
					],
					"operation": [
						"App Invitations Reject"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/user/invitations/distribution_groups/accept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Distribution Group Invitations Accept All"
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
						"Account"
					],
					"operation": [
						"Distribution Group Invitations Accept All"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/user/invitations/orgs/{invitation_token}/accept",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Org Invitations Accept"
					]
				}
			}
		},
		{
			"displayName": "Invitation Token",
			"name": "invitation_token",
			"required": true,
			"description": "The app invitation token that was sent to the user",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Org Invitations Accept"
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
						"Account"
					],
					"operation": [
						"Org Invitations Accept"
					]
				}
			}
		},
		{
			"displayName": "POST /v0.1/user/invitations/orgs/{invitation_token}/reject",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Org Invitations Reject"
					]
				}
			}
		},
		{
			"displayName": "Invitation Token",
			"name": "invitation_token",
			"required": true,
			"description": "The app invitation token that was sent to the user",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Org Invitations Reject"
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
						"Account"
					],
					"operation": [
						"Org Invitations Reject"
					]
				}
			}
		},
		{
			"displayName": "GET /v0.1/user/metadata/optimizely",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Users Get User Metadata"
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
						"Account"
					],
					"operation": [
						"Users Get User Metadata"
					]
				}
			}
		},
];
