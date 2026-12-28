import {
	type ActionRow,
	ButtonStyleTypes,
	MessageComponentTypes,
} from '../components';

// ts-jest type checks this file, so a wrong type fails the test run
describe('component types', () => {
	it('accepts a button with only an emoji', () => {
		const row: ActionRow = {
			type: MessageComponentTypes.ACTION_ROW,
			components: [
				{
					type: MessageComponentTypes.BUTTON,
					style: ButtonStyleTypes.PRIMARY,
					custom_id: 'like',
					emoji: { name: '👍' },
				},
			],
		};
		expect(row.components).toHaveLength(1);
	});

	it('accepts default values on auto-populated selects', () => {
		const row: ActionRow = {
			type: MessageComponentTypes.ACTION_ROW,
			components: [
				{
					type: MessageComponentTypes.USER_SELECT,
					custom_id: 'user',
					default_values: [{ id: '1', type: 'user' }],
				},
				{
					type: MessageComponentTypes.ROLE_SELECT,
					custom_id: 'role',
					default_values: [{ id: '2', type: 'role' }],
				},
				{
					type: MessageComponentTypes.MENTIONABLE_SELECT,
					custom_id: 'mentionable',
					default_values: [
						{ id: '1', type: 'user' },
						{ id: '2', type: 'role' },
					],
				},
				{
					type: MessageComponentTypes.CHANNEL_SELECT,
					custom_id: 'channel',
					default_values: [{ id: '3', type: 'channel' }],
				},
			],
		};
		expect(row.components).toHaveLength(4);
	});
});
