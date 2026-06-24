// In its own file to avoid circular dependencies
export const FILE_EDIT_TOOL_NAME = 'Edit'

// Permission pattern for granting session-level access to the project's .agent/ folder
export const AGENT_FOLDER_PERMISSION_PATTERN = '/.agent/**'

// Permission pattern for granting session-level access to the global ~/.agent/ folder
export const GLOBAL_AGENT_FOLDER_PERMISSION_PATTERN = '~/.agent/**'

export const FILE_UNEXPECTEDLY_MODIFIED_ERROR =
  'File has been unexpectedly modified. Read it again before attempting to write it.'
