import { createRegistry } from '@adaptivebehaviour/manifesto/src/registry';
import { manifesto } from '@adaptivebehaviour/manifesto/src/manifesto/index';
import { desktop } from '@adaptivebehaviour/desktop/src/desktop/index';
import { game } from '@adaptivebehaviour/game/src/index';
import { ui } from '@adaptivebehaviour/ui/src/index';
import { netmaps } from 'netmaps-collection/src/index';

/**
 * The one place this application's collections are composed, in load order. Keep `styles.css` importing each
 * collection's stylesheet in the same order. Add a collection here instead of editing the library's `getCollection.ts`.
 */
export const registry = createRegistry([manifesto, game, desktop, ui, netmaps]);

export const getCollection = registry.getCollection;
