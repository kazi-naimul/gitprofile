import { useEffect, useRef } from 'react';

type Role = (typeof CONFIG.experiences)[number];

/** Groups consecutive roles at the same company. */
const companies = CONFIG.experiences.reduce<Role[][]>((groups, role) => {
  const last = groups[groups.length - 1];
  if (last?.[0].company === role.company) last.push(role);
  else groups.push([role]);
  return groups;
}, []);

const monthIndex = (date: string) => {
  // The leading day keeps "Mar 2025" parseable in every browser.
  const d = date === 'Present' ? new Date() : new Date(`1 ${date}`);
  return d.getFullYear() * 12 + d.getMonth();
};

/** Time at a company, counting both the first and last month. */
const tenure = (roles: Role[]) => {
  const months =
    monthIndex(roles[0].to) - monthIndex(roles[roles.length - 1].from) + 1;
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return [years && `${years} yr`, rest && `${rest} mo`]
    .filter(Boolean)
    .join(' ');
};

/** Career history with a line that fills as the page scrolls. */
const Timeline = () => {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const update = () => {
      const el = list.current!;
      const box = el.getBoundingClientRect();
      const progress = (window.innerHeight * 0.65 - box.top) / box.height;
      const filled = Math.min(1, Math.max(0, progress));
      el.style.setProperty('--progress', String(filled));
      el.querySelectorAll<HTMLElement>(':scope > li').forEach((item) =>
        item.classList.toggle(
          'is-reached',
          item.offsetTop + 12 <= filled * box.height,
        ),
      );
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <ol className="timeline" ref={list}>
      {companies.map((roles) => (
        <li
          key={roles[0].company}
          className={roles[0].to === 'Present' ? 'is-current' : undefined}
        >
          <img className="logo" src={roles[0].logo} alt="" />
          <div className="timeline-head">
            <h3>
              <a href={roles[0].companyLink} target="_blank" rel="noreferrer">
                {roles[0].company}
              </a>
            </h3>
            <span>{tenure(roles)}</span>
          </div>
          <ul>
            {roles.map((role) => (
              <li key={role.from}>
                <span>{role.position}</span>
                <span className="muted">
                  {role.from} –{' '}
                  <span className={role.to === 'Present' ? 'now' : undefined}>
                    {role.to}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </li>
      ))}
      {CONFIG.educations.map((school) => (
        <li key={school.institution}>
          <img className="logo" src={school.logo} alt="" />
          <h3>{school.institution}</h3>
          <ul>
            <li>
              <span>{school.degree}</span>
              <span className="muted">
                {school.from} – {school.to}
              </span>
            </li>
          </ul>
        </li>
      ))}
    </ol>
  );
};

export default Timeline;
