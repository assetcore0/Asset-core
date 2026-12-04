import type { Icon } from "@phosphor-icons/react";

/** A title and a sentence. */
export type Problem = { title: string; body: string };

/** A title, a sentence and an icon. Used for service features and pillars. */
export type IconItem = { title: string; body: string; icon: Icon };
