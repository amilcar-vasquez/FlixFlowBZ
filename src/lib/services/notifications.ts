/**
 * WhatsApp Notification Abstraction Layer
 * Supports multiple providers: Twilio, WhatsApp Cloud API, MessageBird
 */

interface NotifProvider {
	send(to: string, msg: string): Promise<void>;
	sendTemplate(to: string, templateId: string, variables: Record<string, string>): Promise<void>;
}

/** Twilio Provider Implementation */
class TwilioProvider implements NotifProvider {
	private accountSid: string;
	private authToken: string;
	private fromNumber: string;

	constructor(accountSid: string, authToken: string, fromNumber: string) {
		this.accountSid = accountSid;
		this.authToken = authToken;
		this.fromNumber = fromNumber;
	}

	async send(to: string, msg: string): Promise<void> {
		try {
			const response = await fetch('/api/notifications/twilio/send', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ to, message: msg })
			});

			if (!response.ok) {
				throw new Error(`Twilio API error: ${response.statusText}`);
			}
		} catch (error) {
			console.error('Twilio send failed:', error);
			throw error;
		}
	}

	async sendTemplate(to: string, templateId: string, variables: Record<string, string>): Promise<void> {
		try {
			const response = await fetch('/api/notifications/twilio/send-template', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ to, templateId, variables })
			});

			if (!response.ok) {
				throw new Error(`Twilio template send failed: ${response.statusText}`);
			}
		} catch (error) {
			console.error('Twilio template send failed:', error);
			throw error;
		}
	}
}

/** WhatsApp Cloud API Provider Implementation */
class CloudAPIProvider implements NotifProvider {
	private phoneNumberId: string;
	private accessToken: string;
	private businessAccountId: string;

	constructor(phoneNumberId: string, accessToken: string, businessAccountId: string) {
		this.phoneNumberId = phoneNumberId;
		this.accessToken = accessToken;
		this.businessAccountId = businessAccountId;
	}

	async send(to: string, msg: string): Promise<void> {
		try {
			const response = await fetch('/api/notifications/whatsapp-cloud/send', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ to, message: msg })
			});

			if (!response.ok) {
				throw new Error(`WhatsApp Cloud API error: ${response.statusText}`);
			}
		} catch (error) {
			console.error('WhatsApp Cloud API send failed:', error);
			throw error;
		}
	}

	async sendTemplate(to: string, templateId: string, variables: Record<string, string>): Promise<void> {
		try {
			const response = await fetch('/api/notifications/whatsapp-cloud/send-template', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ to, templateId, variables })
			});

			if (!response.ok) {
				throw new Error(`WhatsApp Cloud API template send failed: ${response.statusText}`);
			}
		} catch (error) {
			console.error('WhatsApp Cloud API template send failed:', error);
			throw error;
		}
	}
}

/** MessageBird Provider Implementation */
class MessageBirdProvider implements NotifProvider {
	private apiKey: string;
	private originator: string;

	constructor(apiKey: string, originator: string) {
		this.apiKey = apiKey;
		this.originator = originator;
	}

	async send(to: string, msg: string): Promise<void> {
		try {
			const response = await fetch('/api/notifications/messagebird/send', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ to, message: msg })
			});

			if (!response.ok) {
				throw new Error(`MessageBird API error: ${response.statusText}`);
			}
		} catch (error) {
			console.error('MessageBird send failed:', error);
			throw error;
		}
	}

	async sendTemplate(to: string, templateId: string, variables: Record<string, string>): Promise<void> {
		try {
			const response = await fetch('/api/notifications/messagebird/send-template', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ to, templateId, variables })
			});

			if (!response.ok) {
				throw new Error(`MessageBird template send failed: ${response.statusText}`);
			}
		} catch (error) {
			console.error('MessageBird template send failed:', error);
			throw error;
		}
	}
}

/**
 * Factory function to initialize the appropriate provider based on environment configuration
 */
export function initializeNotificationProvider(): NotifProvider {
	const provider = import.meta.env.VITE_WA_PROVIDER || 'whatsapp-cloud';

	switch (provider) {
		case 'twilio':
			return new TwilioProvider(
				import.meta.env.VITE_TWILIO_ACCOUNT_SID || '',
				import.meta.env.VITE_TWILIO_AUTH_TOKEN || '',
				import.meta.env.VITE_TWILIO_FROM_NUMBER || ''
			);

		case 'messagebird':
			return new MessageBirdProvider(
				import.meta.env.VITE_MESSAGEBIRD_API_KEY || '',
				import.meta.env.VITE_MESSAGEBIRD_ORIGINATOR || ''
			);

		case 'whatsapp-cloud':
		default:
			return new CloudAPIProvider(
				import.meta.env.VITE_WA_PHONE_NUMBER_ID || '',
				import.meta.env.VITE_WA_ACCESS_TOKEN || '',
				import.meta.env.VITE_WA_BUSINESS_ACCOUNT_ID || ''
			);
	}
}

/**
 * Default instance using environment configuration
 */
export const notificationProvider = initializeNotificationProvider();

export type { NotifProvider };
