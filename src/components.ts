/**
 * The type of component
 * @see {@link https://discord.com/developers/docs/components/reference#what-is-a-component}
 */
export enum MessageComponentTypes {
	ACTION_ROW = 1,
	BUTTON = 2,
	STRING_SELECT = 3,
	INPUT_TEXT = 4,
	USER_SELECT = 5,
	ROLE_SELECT = 6,
	MENTIONABLE_SELECT = 7,
	CHANNEL_SELECT = 8,
	SECTION = 9,
	TEXT_DISPLAY = 10,
	THUMBNAIL = 11,
	MEDIA_GALLERY = 12,
	FILE = 13,
	SEPARATOR = 14,
	CONTAINER = 17,
	LABEL = 18,
}

export type MessageComponent =
	| ActionRow
	| Button
	| StringSelect
	| UserSelect
	| RoleSelect
	| MentionableSelect
	| ChannelSelect
	| TextInput
	| Section
	| TextDisplay
	| Thumbnail
	| MediaGallery
	| FileComponent
	| Separator
	| Container
	| Label;

export enum ButtonStyleTypes {
	PRIMARY = 1,
	SECONDARY = 2,
	SUCCESS = 3,
	DANGER = 4,
	LINK = 5,
	PREMIUM = 6,
}

interface BaseComponent {
	type: MessageComponentTypes;
	id?: number;
}

interface BaseButton extends BaseComponent {
	disabled?: boolean;
	type: MessageComponentTypes.BUTTON;
}

interface LabeledButton extends BaseButton {
	emoji?: Partial<Pick<EmojiInfo, 'id' | 'name' | 'animated'>>;
	label?: string;
}

interface PremiumButton extends BaseButton {
	sku_id: string;
	style: ButtonStyleTypes.PREMIUM;
}

interface LinkButton extends LabeledButton {
	url: string;
	style: ButtonStyleTypes.LINK;
}

interface CustomButton extends LabeledButton {
	custom_id: string;
	style:
		| ButtonStyleTypes.PRIMARY
		| ButtonStyleTypes.SECONDARY
		| ButtonStyleTypes.SUCCESS
		| ButtonStyleTypes.DANGER;
}

/**
 * Button component
 * @see {@link https://discord.com/developers/docs/components/reference#button}
 */
export type Button = CustomButton | LinkButton | PremiumButton;

/**
 * Action row component
 * @see {@link https://discord.com/developers/docs/components/reference#action-row}
 */
export type ActionRow = BaseComponent & {
	type: MessageComponentTypes.ACTION_ROW;
	components: Array<
		| Button
		| StringSelect
		| UserSelect
		| RoleSelect
		| MentionableSelect
		| ChannelSelect
		| TextInput
	>;
};

export type SelectComponentType =
	| MessageComponentTypes.STRING_SELECT
	| MessageComponentTypes.USER_SELECT
	| MessageComponentTypes.ROLE_SELECT
	| MessageComponentTypes.MENTIONABLE_SELECT
	| MessageComponentTypes.CHANNEL_SELECT;

// This parent type is to simplify the individual selects while keeping descriptive generated type hints
export type SelectMenu<T extends SelectComponentType> = BaseComponent & {
	type: T;
	custom_id: string;
	placeholder?: string;
	min_values?: number;
	max_values?: number;
	disabled?: boolean;
	required?: boolean;
};

/**
 * Text select menu component
 * @see {@link https://discord.com/developers/docs/components/reference#string-select}
 */
export type StringSelect = SelectMenu<MessageComponentTypes.STRING_SELECT> & {
	options: StringSelectOption[];
};

export type StringSelectOption = {
	label: string;
	value: string;
	description?: string;
	emoji?: Partial<Pick<EmojiInfo, 'id' | 'name' | 'animated'>>;
	default?: boolean;
};

/**
 * Default value of an auto-populated select menu component
 * @see {@link https://discord.com/developers/docs/components/reference#user-select-select-default-value-structure}
 */
export type SelectDefaultValue<T extends 'user' | 'role' | 'channel'> = {
	id: string;
	type: T;
};

/**
 * User select menu component
 * @see {@link https://discord.com/developers/docs/components/reference#user-select}
 */
export type UserSelect = SelectMenu<MessageComponentTypes.USER_SELECT> & {
	default_values?: SelectDefaultValue<'user'>[];
};

/**
 * Role select menu component
 * @see {@link https://discord.com/developers/docs/components/reference#role-select}
 */
export type RoleSelect = SelectMenu<MessageComponentTypes.ROLE_SELECT> & {
	default_values?: SelectDefaultValue<'role'>[];
};

/**
 * Mentionable (role & user) select menu component
 * @see {@link https://discord.com/developers/docs/components/reference#mentionable-select}
 */
export type MentionableSelect =
	SelectMenu<MessageComponentTypes.MENTIONABLE_SELECT> & {
		default_values?: SelectDefaultValue<'user' | 'role'>[];
	};

/**
 * Channel select menu component
 * @see {@link https://discord.com/developers/docs/components/reference#channel-select}
 */
export type ChannelSelect = SelectMenu<MessageComponentTypes.CHANNEL_SELECT> & {
	channel_types?: ChannelTypes[];
	default_values?: SelectDefaultValue<'channel'>[];
};

export enum ChannelTypes {
	GUILD_TEXT = 0,
	DM = 1,
	GUILD_VOICE = 2,
	GROUP_DM = 3,
	GUILD_CATEGORY = 4,
	GUILD_ANNOUNCEMENT = 5,
	GUILD_STORE = 6,
	ANNOUNCEMENT_THREAD = 10,
	PUBLIC_THREAD = 11,
	PRIVATE_THREAD = 12,
	GUILD_STAGE_VOICE = 13,
	GUILD_DIRECTORY = 14,
	GUILD_FORUM = 15,
	GUILD_MEDIA = 16,
}

/**
 * Text input component
 * @see {@link https://discord.com/developers/docs/components/reference#text-input}
 */
export type TextInput = {
	type: MessageComponentTypes.INPUT_TEXT;
	custom_id: string;
	style: TextStyleTypes.SHORT | TextStyleTypes.PARAGRAPH;
	label?: string;
	min_length?: number;
	max_length?: number;
	required?: boolean;
	value?: string;
	placeholder?: string;
};

/** @deprecated `InputText` has been renamed to `TextInput` */
export type InputText = TextInput;

export enum TextStyleTypes {
	SHORT = 1,
	PARAGRAPH = 2,
}

export type EmojiInfo = {
	name: string | undefined;
	id: string | undefined;
	// Should define the user object in future
	// biome-ignore lint/suspicious/noExplicitAny: user object not fully typed yet
	user?: { [key: string]: any };
	roles?: string[];
	require_colons?: boolean;
	managed?: boolean;
	available?: boolean;
	animated?: boolean;
};

/**
 * Section component
 * @see {@link https://discord.com/developers/docs/components/reference#section}
 */
export interface Section extends BaseComponent {
	type: MessageComponentTypes.SECTION;
	components: TextDisplay[] & { length: 1 | 2 | 3 };
	accessory: Thumbnail | Button;
}

/**
 * Text display component
 * @see {@link https://discord.com/developers/docs/components/reference#text-display}
 */
export interface TextDisplay extends BaseComponent {
	type: MessageComponentTypes.TEXT_DISPLAY;
	content: string;
}

/**
 * Thumbnail component
 * @see {@link https://discord.com/developers/docs/components/reference#thumbnail}
 */
export interface Thumbnail extends BaseComponent {
	type: MessageComponentTypes.THUMBNAIL;
	media: UnfurledMediaItem;
	description?: string;
	spoiler?: boolean;
}

/**
 * Media gallery component
 * @see {@link https://discord.com/developers/docs/components/reference#media-gallery}
 */
export interface MediaGallery extends BaseComponent {
	type: MessageComponentTypes.MEDIA_GALLERY;
	items: Array<MediaGalleryItem>;
}

export interface MediaGalleryItem {
	media: UnfurledMediaItem;
	description?: string;
	spoiler?: boolean;
}

/**
 * File component
 * @see {@link https://discord.com/developers/docs/components/reference#file}
 */
export interface FileComponent extends BaseComponent {
	type: MessageComponentTypes.FILE;
	file: UnfurledMediaItem;
	spoiler?: boolean;
}

/**
 * Separator component
 * @see {@link https://discord.com/developers/docs/components/reference#separator}
 */
export interface Separator extends BaseComponent {
	type: MessageComponentTypes.SEPARATOR;
	divider?: boolean;
	spacing?: SeparatorSpacingTypes;
}

export enum SeparatorSpacingTypes {
	SMALL = 1,
	LARGE = 2,
}

/**
 * Container component
 * @see {@link https://discord.com/developers/docs/components/reference#container}
 */
export interface Container extends BaseComponent {
	type: MessageComponentTypes.CONTAINER;
	components: Array<MessageComponent>;
	accent_color?: number | null;
	spoiler?: boolean;
}

/**
 * Label component
 * @see {@link https://discord.com/developers/docs/components/reference#label}
 */
export interface Label extends BaseComponent {
	type: MessageComponentTypes.LABEL;
	label: string;
	description?: string;
	component: StringSelect | TextInput;
}

export interface UnfurledMediaItem {
	url: string;
	proxy_url?: string;
	height?: number | null;
	width?: number | null;
	content_type?: string;
}
