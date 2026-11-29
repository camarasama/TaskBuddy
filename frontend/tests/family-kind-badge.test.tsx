/**
 * The admin family badge: a demo family shows where its logins were posted ("Demo: reddit"), so the
 * owner can tell each launch post's family apart from the Play review family and real families.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { FamilyKindBadge } from '../src/components/admin/FamilyKindBadge';

describe('FamilyKindBadge', () => {
  it('names the source of a demo family', () => {
    const html = renderToStaticMarkup(<FamilyKindBadge isDemoAccount demoSource="reddit" isTestAccount />);
    expect(html).toContain('Demo: reddit');
    expect(html).not.toContain('Test');
  });

  it('shows plain "Demo" for a demo family created before sources existed', () => {
    expect(renderToStaticMarkup(<FamilyKindBadge isDemoAccount demoSource={null} isTestAccount />)).toContain('>Demo<');
  });

  it('shows "Test" for a test family and nothing for a real one', () => {
    expect(renderToStaticMarkup(<FamilyKindBadge isTestAccount />)).toContain('Test');
    expect(renderToStaticMarkup(<FamilyKindBadge />)).toBe('');
  });
});
