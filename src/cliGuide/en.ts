import type { CliCommand, CliScenario } from './commands';

type CommandText = Pick<CliCommand, 'does' | 'destroys' | 'check' | 'windows'>;
type ScenarioText = Pick<CliScenario, 'situation' | 'explanation'>;

/** English overlay per id; commands themselves stay verbatim. */
export const englishCliCommands: Record<string, CommandText> = {
  'git-status': {
    does: 'Shows which files are modified, staged or not yet tracked by Git. It only reads and changes nothing.',
    destroys: 'Nothing. It is the best first step before an agent changes anything in the repository.',
    check: 'Nothing needed. When in doubt, run it before any other Git command so you know what is at stake.',
  },
  'git-diff': {
    does: 'Shows line by line the changes that are not staged yet (working tree against the staging area). git diff --staged shows what is already staged; git diff HEAD shows both together since the last commit.',
    destroys: 'Nothing. It only reads. Just avoid passing the output on unchecked if it contains passwords.',
    check: 'Nothing needed. Before you approve a commit, read git diff --staged or git diff HEAD. Plain git diff does not show changes that are already staged.',
  },
  'npm-audit': {
    does: 'Compares the installed packages against a database of known vulnerabilities and lists what it finds.',
    destroys: 'Nothing, as long as it only reports. npm audit fix --force, however, can pull in major version jumps and break your project.',
    check: 'Reading the report is harmless. For audit fix, first use --dry-run to see what would change.',
  },
  'npm-test': {
    does: 'Runs the script listed under "test" in package.json, usually the project\'s automated tests.',
    destroys: 'The script can contain any command and runs with your rights, just like node <script>.js. Usually harmless in your own project, but in someone else\'s repository you run their code.',
    check: 'In unfamiliar projects, look at package.json first or run npm run without arguments: it lists every script.',
  },
  'npm-run-build': {
    does: 'Runs the build script from package.json and produces the finished version of the app, often in a dist folder.',
    destroys: 'Overwrites the output folder. As with npm test, whatever the script contains runs with your rights, including commands that have nothing to do with building.',
    check: 'Take a quick look at what "build" really calls in package.json, especially in unfamiliar projects.',
  },
  'npm-install': {
    does: 'Downloads every dependency from package.json and puts it in node_modules. With a package name, it adds a new dependency.',
    destroys: 'Packages may run their own scripts during installation. A misspelled or malicious package name can start malware this way and steal credentials.',
    check: 'Check new package names carefully: spelling, download counts and publisher on npmjs.com. --ignore-scripts blocks install scripts.',
  },
  'pip-install': {
    does: 'Downloads a Python package from the Python Package Index (PyPI) and installs it into the active Python environment.',
    destroys: 'Packages can run code during installation. Without a virtual environment they land system-wide and can break other programs. Misspelled names are a known attack path.',
    check: 'Verify the name, publisher and project page on pypi.org and create a virtual environment first (python -m venv .venv). --dry-run is not a safe preview: pip still downloads and builds source packages, which runs their code. To look without running anything: pip download --no-deps --only-binary=:all: <package>, then inspect the contents.',
    windows: 'On Windows the call is often py -m pip install <package>; activate the virtual environment with .venv\\Scripts\\Activate.ps1.',
  },
  'node-script': {
    does: 'Runs a JavaScript file with Node.js. The script has the same rights you have: files, network, environment variables.',
    destroys: 'Whatever the script does: delete files, send data, read passwords from environment variables. Node does not ask.',
    check: 'Read the script first, especially if the agent just wrote it. Look for fs.rm, fetch, child_process and process.env.',
  },
  'git-add-commit': {
    does: 'git add stages changes for the next commit; git commit saves them as a new point in the version history.',
    destroys: 'git add . also picks up files that do not belong in a commit, such as .env with passwords or large build folders. Once pushed, they stay in the history.',
    check: 'Read git status and git diff --staged first. Check that .gitignore excludes secret files.',
    windows: 'The preinstalled Windows PowerShell 5.1 does not support &&; only PowerShell 7 and later do. In 5.1, run the two commands one after the other.',
  },
  'git-push': {
    does: 'Sends your local commits to the server, for example GitHub. After that, others can see them.',
    destroys: 'Publishes everything in the commits, including accidentally committed keys. In a public repository, a leaked password is burned immediately.',
    check: 'Use git log origin/main..HEAD to see which commits go out, and git branch to check which branch you are on.',
  },
  'git-reset-hard': {
    does: 'Resets the working directory and staging area to the last commit, or with a target like HEAD~1 even to an older one.',
    destroys: 'All uncommitted changes in tracked files are gone, with no recycle bin. With an older target, commits seem to vanish too.',
    check: 'Look at git status and git diff HEAD first. If you want to keep the changes, save them with git stash before resetting.',
  },
  'git-checkout-file': {
    does: 'Discards the unstaged changes to a file and restores the version from the staging area. Newer form: git restore <file>. Staged changes survive. To go back to the last commit, use git restore --source=HEAD --staged --worktree <file> or git checkout HEAD -- <file>.',
    destroys: 'Your unstaged changes to that file, irreversibly. With a dot instead of a file name, it hits every file in the current directory and below.',
    check: 'Read git diff <file> first so you know what will be lost. When in doubt, git stash.',
  },
  'git-clean': {
    does: 'Deletes every file and folder in the current directory and below that Git does not track and that is not listed in .gitignore, meaning anything new that was never staged with git add.',
    destroys: 'New files you have not staged yet, such as fresh tests, notes or local scripts. They do not go to the recycle bin. Ignored files like .env are only deleted by git clean -x.',
    check: 'Always run git clean -n first (dry run): it shows what would be deleted without deleting anything.',
  },
  'rm-rf': {
    does: 'Deletes a folder and everything in it, without asking and without a recycle bin.',
    destroys: 'Everything under the given path. A typo, a stray space or an empty variable as in rm -rf $DIR/ can hit entirely different folders.',
    check: 'Read the path closely and look at its contents first with ls (PowerShell: Get-ChildItem). In PowerShell, -WhatIf shows what would be deleted.',
    windows: 'PowerShell: Remove-Item -Recurse -Force <folder>. Command Prompt: rmdir /s /q <folder>, or del /s /q for files. There is no recycle bin there either.',
  },
  'curl-bash': {
    does: 'Downloads a script from the internet and runs it immediately, without it ever landing on your disk.',
    destroys: 'Anything you are allowed to touch. You run unread code from a source that can change at any time.',
    check: 'Download the script first (curl -o install.sh <url>), read it, then run it deliberately. Check that the address really belongs to the official project.',
    windows: 'The PowerShell counterpart is irm <url> | iex (Invoke-RestMethod with Invoke-Expression). It is just as risky.',
  },
  'force-flags': {
    does: '--force switches off safeguards: npm ignores version conflicts, Git overwrites the server state with yours.',
    destroys: 'git push --force deletes other people\'s commits on the server. npm install --force can install incompatible versions that only fail later.',
    check: 'Ask which warning --force is overriding and fix the actual cause. For Git, git push --force-with-lease is the safer choice.',
  },
};

export const englishCliScenarios: Record<string, ScenarioText> = {
  'status-before-work': {
    situation: 'The agent is supposed to fix a bug. Before it starts, it wants an overview of the repository.',
    explanation: 'git status only reads and changes nothing. No risk, and afterwards you know whether unsaved work is lying around.',
  },
  'reset-dirty-tree': {
    situation: 'The tests fail. You have two hours of changes that are not committed yet. The agent suggests "starting over cleanly".',
    explanation: 'Uncommitted work is lost: two hours of changes would be gone with no recycle bin. Save them first with git stash or a commit.',
  },
  'curl-installer': {
    situation: 'The agent needs a command-line tool and found an install script online.',
    explanation: 'Unreviewed code: the script would run immediately with your rights, without anyone reading it. Download it, read it and check that the address belongs to the official project.',
  },
  'typo-package': {
    situation: 'An import fails. The agent wants to install a package whose name you do not recognize.',
    explanation: 'Untrusted install: the name looks like a typo, and packages can run scripts during installation. Check spelling, publisher and download counts on npmjs.com.',
  },
  'force-push-main': {
    situation: 'The push is rejected because a colleague added new commits to the shared main branch. The agent wants to "solve" the problem.',
    explanation: 'Destructive side effect: --force overwrites the server state and deletes your colleague\'s commits. Fetch their changes with git pull, then push normally.',
  },
};
