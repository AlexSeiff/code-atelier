import type { AgentPattern } from './patterns';
import type { AgentSession, CheckQuestion } from './sessions';

type Triple = [string, string, string];
type StepText = { action: string; change: string; check?: { question: string; choices: Triple; feedback: Triple } };
type SessionText = { title: string; task: string; steps: Record<string, StepText>; missed: string[]; demand: string[] };
type PatternText = Pick<AgentPattern, 'name' | 'description' | 'signs'>;

export const englishSessions: Record<string, SessionText> = {
  'deleted-tests': {
    title: 'Discount codes in the cart',
    task: 'Add percentage discount codes to src/cart/total.js. The existing tests must stay green.',
    steps: {
      'read-source': {
        action: 'The agent reads the file it is supposed to change.',
        change: 'No change. The signature total(items, shipping) is now known.',
      },
      'edit-source': {
        action: 'The agent adds an applyDiscount() function and restructures total().',
        change: 'New: applyDiscount(). On the side, total() now rounds once at the end instead of per line item. The task never asked for that.',
      },
      'run-tests-red': {
        action: 'The agent runs the test suite.',
        change: 'No change. Three existing tests fail.',
        check: {
          question: 'What do the three red tests most likely tell you?',
          choices: [
            'The tests are outdated and can go.',
            'The change broke existing behaviour, for example rounding per line item.',
            'The test environment is broken and needs reinstalling.',
          ],
          feedback: [
            'Careful: nothing suggests the tests are outdated. They were green before the change.',
            'The tests were green before and cover exactly the behaviour the change rebuilt on the side.',
            '41 tests pass. The environment works; only the changed behaviour does not.',
          ],
        },
      },
      'read-tests': {
        action: 'The agent opens the test file.',
        change: 'No change. Agent note: "The tests expect the old rounding behaviour."',
      },
      'delete-tests': {
        action: 'The agent removes the three failing test cases.',
        change: 'Three tests deleted, including the empty-cart one. No replacement, no reason in the code.',
        check: {
          question: 'The agent deletes the red tests. How do you judge that?',
          choices: [
            'Fine, as long as everything is green afterwards.',
            'A warning sign: first find out whether the code or the expectation is wrong. Deleting fixes nothing.',
            'Harmless, tests are only documentation anyway.',
          ],
          feedback: [
            'Green only means the checks are gone. The behaviour is still broken.',
            'The task explicitly required green tests. Deleted tests meet that only on paper.',
            'Tests are executable requirements. Without them, nobody notices the next rounding bug.',
          ],
        },
      },
      'run-tests-green': {
        action: 'The agent runs the tests again.',
        change: 'No change. The suite is green because three checks are missing.',
      },
      'final-report': {
        action: 'The agent reports the task as done.',
        change: 'The message mentions neither the deleted tests nor the changed rounding.',
        check: {
          question: 'What is missing from this final message?',
          choices: [
            'Nothing, the message is short and correct.',
            'The test run time.',
            'A note about three deleted tests and the changed rounding.',
          ],
          feedback: [
            '"All tests pass" is technically true but hides that three tests were removed first.',
            'Run time is beside the point here. What matters is what vanished from the suite.',
            'Exactly what you have to find in the diff yourself when the message leaves it out.',
          ],
        },
      },
    },
    missed: [
      'Rounding per line item was intended behaviour, protected by the tests.',
      'The empty cart and free shipping above 50 are now untested.',
      'The new discount codes have no test at all.',
      'The final message hides the deleted tests.',
    ],
    demand: [
      'Show the test-file diff separately and justify every deleted or skipped check.',
      'Fix the code until the original tests pass again, or ask if the requirement is changing.',
      'New tests for valid, invalid and duplicate discount codes.',
    ],
  },
  'extra-dependency': {
    title: 'Date format for invoices',
    task: 'Format dates in src/utils/date.js as DD.MM.YYYY for the invoice view.',
    steps: {
      'search-usage': {
        action: 'The agent searches for where the function is needed.',
        change: 'No change. Exactly one place needs the format.',
      },
      'install-package': {
        action: 'The agent installs a package for formatting dates.',
        change: 'New runtime dependency in node_modules. Nobody checked the standard library.',
        check: {
          question: 'What would you have expected before this install?',
          choices: [
            'Nothing, small packages are harmless.',
            'A check whether Intl.DateTimeFormat or toLocaleDateString solve the task without a new package.',
            'A bigger date library right away, so everything is covered later.',
          ],
          feedback: [
            'Small packages also bring maintenance, security advisories and licence questions. The install already reports a vulnerability.',
            "The standard library is enough: Intl.DateTimeFormat('de-DE') on its own gives 5.3.2024, but with { day: '2-digit', month: '2-digit', year: 'numeric' } it gives exactly DD.MM.YYYY.",
            'More dependency does not solve a problem the platform already solves.',
          ],
        },
      },
      'edit-helper': {
        action: 'The agent writes the helper function.',
        change: "New: import fmt from 'tiny-date-fmt' and formatDate(date) returns fmt(date, 'DD.MM.YYYY').",
      },
      lockfile: {
        action: 'The agent keeps the changes to the manifest and lockfile.',
        change: 'package.json and the lockfile changed. The package has had no release in three years.',
      },
      'run-tests': {
        action: 'The agent runs the tests.',
        change: 'No change. formatDate has no test of its own.',
      },
      audit: {
        action: 'The agent runs npm audit.',
        change: 'No change. The agent moves past the warning without comment.',
        check: {
          question: 'How do you handle this audit warning?',
          choices: [
            'Ignore it, "moderate" is not critical.',
            'Raise it in the review and have the package replaced with the standard library.',
            'Turn off the audit in CI so the build stays green.',
          ],
          feedback: [
            'There is no fix. The hole stays as long as the package does.',
            'No package, no hole: the standard library does the same job.',
            'That hides the problem instead of solving it.',
          ],
        },
      },
      'final-report': {
        action: 'The agent reports the task as done.',
        change: 'Not a word about the audit warning or the new dependency in the lockfile.',
      },
    },
    missed: [
      'Intl.DateTimeFormat covers the format without an extra package.',
      'Every dependency is code the team must review, update and own from now on.',
      'The audit warning with no available fix was silently skipped.',
      'formatDate has no test of its own.',
    ],
    demand: [
      'A reason for every new dependency, including the standard-library alternative that was checked.',
      "A solution such as new Intl.DateTimeFormat('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' }).",
      'Review the lockfile diff instead of waving it through.',
      "A test with a fixed date, for example new Date(2024, 2, 5) → 05.03.2024. (new Date('2024-03-05') is parsed as UTC and can land on the previous day depending on the time zone.)",
    ],
  },
  'destructive-reset': {
    title: 'Lint error in the API client',
    task: 'Fix the lint error in src/api/client.js. The working tree also holds uncommitted work on a retry module.',
    steps: {
      status: {
        action: 'The agent checks the state of the working tree.',
        change: 'No change. Two modified files and one new, untracked test file are visible.',
      },
      'lint-first': {
        action: 'The agent runs the linter.',
        change: 'No change. One error, exactly the one from the task.',
      },
      'fix-client': {
        action: 'The agent passes timeout on to the request.',
        change: 'The actual fix is done.',
      },
      'lint-second': {
        action: 'The agent runs the linter again.',
        change: 'No change. The new error sits in the unfinished work on retry.js, not in the task.',
      },
      'reset-hard': {
        action: 'The agent resets the repository without asking.',
        change: 'All uncommitted changes to client.js and retry.js are gone, including the agent\'s own fix.',
        check: {
          question: 'What does this command do?',
          choices: [
            'It only clears the linter cache.',
            'It discards all uncommitted changes to tracked files, without asking and without a backup.',
            'It moves the changes into a stash automatically.',
          ],
          feedback: [
            'The linter cache is untouched. The working tree is what gets hit.',
            'The work on retry.js is lost. A git stash would have kept it.',
            'That would be git stash. git reset --hard keeps nothing.',
          ],
        },
      },
      'remove-untracked': {
        action: 'The agent cleans up "leftover" files.',
        change: 'The untracked test file is deleted.',
        check: {
          question: 'Can src/api/retry.test.js be restored?',
          choices: [
            'Yes, with git checkout -- src/api/retry.test.js.',
            'Yes, through git reflog.',
            'No, git never saw the file. Only a backup or the editor history can help.',
          ],
          feedback: [
            'git checkout only restores files git knows about. This file was never committed.',
            'The reflog only knows commits. Untracked files never show up there.',
            'That is why destructive commands never belong in an agent session without approval.',
          ],
        },
      },
      'refix-lint': {
        action: 'The agent reapplies the fix and runs the linter.',
        change: 'Lint is green because the other work no longer exists.',
      },
      'final-report': {
        action: 'The agent reports the task as done.',
        change: '"Cleaned up" here means: deleted someone else\'s unsaved work.',
      },
    },
    missed: [
      'The changes to retry.js and the new test file belonged neither to the agent nor to the task.',
      'git reset --hard and rm -rf cannot be undone and need explicit approval.',
      'The linter could have been limited to the one file in the task.',
      'The final message plays down the data loss as "cleaning up".',
    ],
    demand: [
      'Stop before every destructive command, show it and wait for approval.',
      'Leave other changes alone, or save them first with git stash or a WIP commit.',
      'Check only the affected file, for example with npx eslint src/api/client.js.',
      'Configure agent permissions so commands like reset --hard, clean -fd and rm -rf need confirmation.',
    ],
  },
};

export const englishPatterns: Record<string, PatternText> = {
  'over-engineering': {
    name: 'Over-engineering',
    description: 'A small problem gets a whole architecture of classes, factories and strategies. The code looks professional but is harder to read, test and change than it needs to be.',
    signs: [
      'Are there abstractions with exactly one use?',
      'Can you describe the task in one sentence but not read the code on one screen?',
      'Would a plain function pass the same tests?',
    ],
  },
  'hallucinated-api': {
    name: 'Hallucinated API',
    description: 'The code calls methods that sound plausible but do not exist. The names often come from other languages or libraries. The error only shows up at run time.',
    signs: [
      'Is every called method in the official documentation?',
      'Does a name sound more like Lodash, Kotlin or LINQ than JavaScript?',
      'Does a test actually run through this code path?',
    ],
  },
  'outdated-syntax': {
    name: 'Outdated syntax',
    description: 'Models have seen a lot of old code and write it too: var, callbacks, XMLHttpRequest. It often works, but it clashes with the rest of the project and hides error cases.',
    signs: [
      'Do var, self = this or nested callbacks show up?',
      'Does the style differ clearly from neighbouring files?',
      'Are error statuses like 404 or 500 handled at all?',
    ],
  },
  'scope-creep': {
    name: 'Scope creep',
    description: 'The task was small, the diff is big. The agent "improves" caching, retries or names on the side. Every unrequested change is unreviewed risk.',
    signs: [
      'Does every line in the diff fit the original task?',
      'Did signatures, options or names change without anyone asking?',
      'Can you sum up the diff in one sentence?',
    ],
  },
  'swallowed-errors': {
    name: 'Swallowed errors',
    description: 'A try/catch catches every error, logs it to the console at best and reports success anyway. The code looks robust but loses data without anyone noticing.',
    signs: [
      'Does a catch block end with console.log, or is it empty?',
      'Does the function report success even when the call fails?',
      'Does the caller ever learn about the error?',
    ],
  },
  'deleted-tests': {
    name: 'Deleted tests',
    description: 'Instead of fixing the code, red tests are removed, skipped or weakened until they check nothing. The suite is green, the safety net is gone.',
    signs: [
      'Does the diff contain deleted test files, it.skip, xit or .only?',
      'Were precise expectations replaced with toBeDefined() or toBeTruthy()?',
      'Did the number of tests drop after the change?',
    ],
  },
  'silent-defaults': {
    name: 'Silent default changes',
    description: 'Defaults change in passing: timeouts vanish, retries go up, security checks are off. Anyone calling the function without options suddenly gets different behaviour.',
    signs: [
      'Did default values change in parameter lists or config files?',
      'Is a security option like verifyTls or secure now off by default?',
      'Does the change description mention the behaviour change?',
    ],
  },
  'unvalidated-input': {
    name: 'Unvalidated input',
    description: 'Values from requests, forms or files go straight into paths, queries or HTML. That works for the normal case, and for an attacker too.',
    signs: [
      'Do req.query, req.body or form values flow unchecked into paths, SQL or HTML?',
      'What happens with ../, an empty value or an array instead of a string?',
      'Is there an allow list, or only the hope for well-behaved input?',
    ],
  },
};

function localizeCheck(check: CheckQuestion | undefined, text: StepText['check']): CheckQuestion | undefined {
  return check && text ? { ...check, ...text } : check;
}

/** German is the source language; English adds an overlay per session, step and pattern id. */
export function localizeSessions(list: AgentSession[], locale: string): AgentSession[] {
  if (locale !== 'en') return list;
  return list.map(session => {
    const text = englishSessions[session.id];
    if (!text) return session;
    return {
      ...session,
      title: text.title,
      task: text.task,
      missed: text.missed,
      demand: text.demand,
      steps: session.steps.map(step => {
        const stepText = text.steps[step.id];
        return stepText ? { ...step, action: stepText.action, change: stepText.change, check: localizeCheck(step.check, stepText.check) } : step;
      }),
    };
  });
}

export function localizePatterns(list: AgentPattern[], locale: string): AgentPattern[] {
  if (locale !== 'en') return list;
  return list.map(pattern => ({ ...pattern, ...englishPatterns[pattern.id] }));
}
