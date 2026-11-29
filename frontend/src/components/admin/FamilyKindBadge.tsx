/**
 * The demo / test badge shown next to a family name on the admin family pages.
 *
 * A demo family (its logins are posted on a launch site) shows where it was posted, e.g.
 * "Demo: reddit", so each post's family can be told apart. A plain test family shows "Test".
 * Real families show nothing.
 */
interface Props {
  isDemoAccount?: boolean;
  demoSource?: string | null;
  isTestAccount?: boolean;
}

export function FamilyKindBadge({ isDemoAccount, demoSource, isTestAccount }: Props) {
  if (isDemoAccount) {
    return (
      <span className="inline-flex items-center text-xs font-medium text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full">
        {demoSource ? `Demo: ${demoSource}` : 'Demo'}
      </span>
    );
  }
  if (isTestAccount) {
    return (
      <span className="inline-flex items-center text-xs font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full">
        Test
      </span>
    );
  }
  return null;
}
