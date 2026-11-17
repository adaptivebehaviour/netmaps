import { useState } from 'react';
import { ab } from './ab';
import { NewWorkspaceDialog } from './NewWorkspaceDialog';
import { Toolbar } from './Toolbar';

/** The starter screen is a toolbar for creating and opening workspaces, and nothing else. */
export function App() {
  // The location the "new workspace" dialog starts with; `null` while the dialog is closed.
  const [newWorkspaceLocation, setNewWorkspaceLocation] = useState<string | null>(null);

  const newWorkspace = async () => setNewWorkspaceLocation((await ab.workspace.beginNew()).location);
  const openWorkspace = async () => {
    await ab.workspace.open();
  };

  return (
    <main className="min-h-screen" data-testid="app">
      <Toolbar onNewWorkspace={() => void newWorkspace()} onOpenWorkspace={() => void openWorkspace()} />
      {newWorkspaceLocation !== null ? (
        <NewWorkspaceDialog
          initialLocation={newWorkspaceLocation}
          onChooseLocation={async () => (await ab.workspace.chooseLocation())?.location ?? null}
          onCreate={async (name) => {
            await ab.workspace.create({ name });
            setNewWorkspaceLocation(null);
          }}
          onCancel={() => setNewWorkspaceLocation(null)}
        />
      ) : null}
    </main>
  );
}
