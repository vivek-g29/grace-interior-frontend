/** Your logo, sized like a text icon (1.15em). Use it anywhere the snowflake icon was used. */
export default function LogoIcon({ className = '', ...rest }) {
  return <img className={`logo-ico ${className}`.trim()} src="/logo.png" alt="" aria-hidden="true" {...rest} />;
}