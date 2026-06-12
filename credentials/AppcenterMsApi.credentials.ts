import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AppcenterMsApi implements ICredentialType {
        name = 'N8nDevAppcenterMsApi';

        displayName = 'Appcenter Ms API';

        icon: Icon = { light: 'file:../nodes/AppcenterMs/appcenter-ms.png', dark: 'file:../nodes/AppcenterMs/appcenter-ms.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://api.appcenter.ms',
                        required: true,
                        placeholder: 'https://api.appcenter.ms',
                        description: 'The base URL of your Appcenter Ms API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-API-Token': '={{$credentials.apiKey}}',
                        },
                },
        };


}
