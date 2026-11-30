import { Icon } from './Icon.jsx';

const VARIANT_CLASS = {
  navy: 'btn-navy',
  whatsapp: 'btn-whatsapp',
};

export function Button({
  variant = 'navy',
  icon = null,
  href = null,
  type = 'button',
  className = '',
  children,
  ...props
}) {
  const classes = `${VARIANT_CLASS[variant]} ${className}`;
  const content = (
    <>
      {icon && <Icon name={icon} />}
      {children}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  );
}
