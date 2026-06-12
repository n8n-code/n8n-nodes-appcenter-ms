import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { accountDescription } from './resources/account';
import { alertingDescription } from './resources/alerting';
import { analyticsDescription } from './resources/analytics';
import { billingDescription } from './resources/billing';
import { buildDescription } from './resources/build';
import { codepushDescription } from './resources/codepush';
import { crashDescription } from './resources/crash';
import { distributeDescription } from './resources/distribute';
import { errorsDescription } from './resources/errors';
import { exportDescription } from './resources/export';
import { gdprDescription } from './resources/gdpr';
import { testDescription } from './resources/test';

export class AppcenterMs implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Appcenter Ms',
                name: 'N8nDevAppcenterMs',
                icon: { light: 'file:./appcenter-ms.png', dark: 'file:./appcenter-ms.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Microsoft Visual Studio App Center API',
                defaults: { name: 'Appcenter Ms' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAppcenterMsApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Account",
					"value": "Account",
					"description": ""
				},
				{
					"name": "Alerting",
					"value": "Alerting",
					"description": ""
				},
				{
					"name": "Analytics",
					"value": "Analytics",
					"description": ""
				},
				{
					"name": "Billing",
					"value": "Billing",
					"description": ""
				},
				{
					"name": "Build",
					"value": "Build",
					"description": ""
				},
				{
					"name": "Codepush",
					"value": "Codepush",
					"description": ""
				},
				{
					"name": "Crash",
					"value": "Crash",
					"description": ""
				},
				{
					"name": "Distribute",
					"value": "Distribute",
					"description": ""
				},
				{
					"name": "Errors",
					"value": "Errors",
					"description": ""
				},
				{
					"name": "Export",
					"value": "Export",
					"description": ""
				},
				{
					"name": "Gdpr",
					"value": "Gdpr",
					"description": ""
				},
				{
					"name": "Test",
					"value": "Test",
					"description": ""
				}
			],
			"default": ""
		},
		...accountDescription,
		...alertingDescription,
		...analyticsDescription,
		...billingDescription,
		...buildDescription,
		...codepushDescription,
		...crashDescription,
		...distributeDescription,
		...errorsDescription,
		...exportDescription,
		...gdprDescription,
		...testDescription
                ],
        };
}
