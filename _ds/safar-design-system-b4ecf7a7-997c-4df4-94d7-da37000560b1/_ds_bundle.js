/* @ds-bundle: {"format":4,"namespace":"SAFARDesignSystem_b4ecf7","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"IconButton","sourcePath":"components/actions/IconButton.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"Badge","sourcePath":"components/display/Badge.jsx"},{"name":"Card","sourcePath":"components/display/Card.jsx"},{"name":"Tag","sourcePath":"components/display/Tag.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"e8738618d0f6","components/actions/IconButton.jsx":"aaf2eda75d61","components/core/Icon.jsx":"7d7ce862c388","components/display/Badge.jsx":"0e17c1d75cfa","components/display/Card.jsx":"8a44c6e08d1b","components/display/Tag.jsx":"bdd48739a656","components/feedback/Dialog.jsx":"107e8d2a17c9","components/feedback/Toast.jsx":"1ed6e8091fbc","components/feedback/Tooltip.jsx":"e32bd0bb78d0","components/forms/Checkbox.jsx":"7605951fe901","components/forms/Input.jsx":"a5c2f184eeec","components/forms/Radio.jsx":"bf92a778d858","components/forms/Select.jsx":"97fb90b5ae3f","components/forms/Switch.jsx":"ace30beb5b05","components/navigation/Tabs.jsx":"9e4fc1e7e3bb","ui_kits/website/Article.jsx":"6c9dd6b63ee7","ui_kits/website/Chrome.jsx":"bfe971391703","ui_kits/website/Home.jsx":"d6df58d61c7a","ui_kits/website/Publications.jsx":"b72ade9625c6","ui_kits/website/data.js":"0f6e8323d2e6"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.SAFARDesignSystem_b4ecf7 = window.SAFARDesignSystem_b4ecf7 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Icon.jsx
try { (() => {
const pascal = n => n.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join('');
function Icon({
  name,
  size = 20,
  strokeWidth = 2,
  color = 'currentColor',
  style,
  ...rest
}) {
  const lib = typeof window !== 'undefined' && window.lucide && window.lucide.icons;
  let node = lib ? lib[pascal(name)] : null;
  if (node && node[0] === 'svg') node = node[2];
  return React.createElement('svg', {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: color,
    strokeWidth,
    strokeLinecap: 'square',
    strokeLinejoin: 'miter',
    'aria-hidden': true,
    style: {
      flexShrink: 0,
      display: 'block',
      ...style
    },
    ...rest
  }, (node || []).map(([tag, attrs], i) => React.createElement(tag, {
    key: i,
    ...attrs
  })));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/actions/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
const H = {
  sm: 'var(--control-h-sm)',
  md: 'var(--control-h-md)',
  lg: 'var(--control-h-lg)'
};
const P = {
  sm: '0 12px',
  md: '0 20px',
  lg: '0 28px'
};
const FS = {
  sm: 13,
  md: 15,
  lg: 17
};
function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  iconLeft,
  iconRight,
  fullWidth = false,
  href,
  type = 'button',
  onClick,
  children,
  style
}) {
  const [h, setH] = useState(false);
  const [a, setA] = useState(false);
  const v = {
    primary: {
      bg: h ? 'var(--red)' : 'var(--ink)',
      fg: 'var(--paper)',
      bd: h ? 'var(--red)' : 'var(--ink)'
    },
    accent: {
      bg: h ? 'var(--red-700)' : 'var(--red)',
      fg: 'var(--white)',
      bd: h ? 'var(--red-700)' : 'var(--red)'
    },
    secondary: {
      bg: h ? 'var(--ink)' : 'transparent',
      fg: h ? 'var(--paper)' : 'var(--ink)',
      bd: 'var(--ink)'
    },
    inverse: {
      bg: h ? 'var(--red)' : 'var(--paper)',
      fg: h ? 'var(--white)' : 'var(--ink)',
      bd: h ? 'var(--red)' : 'var(--paper)'
    },
    ghost: {
      bg: 'transparent',
      fg: h ? 'var(--red)' : 'var(--ink)',
      bd: 'transparent'
    }
  }[variant];
  const s = {
    display: fullWidth ? 'flex' : 'inline-flex',
    width: fullWidth ? '100%' : undefined,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: H[size],
    padding: variant === 'ghost' ? '0 4px' : P[size],
    font: `var(--weight-bold) ${FS[size]}px/1 var(--font-ui)`,
    letterSpacing: '.04em',
    textTransform: 'uppercase',
    textDecoration: variant === 'ghost' ? 'underline' : 'none',
    textUnderlineOffset: 4,
    textDecorationThickness: h ? 2 : 1,
    background: v.bg,
    color: v.fg,
    border: `2px solid ${v.bd}`,
    borderRadius: 0,
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? .4 : 1,
    transform: a && !disabled ? 'translate(1px,1px)' : 'none',
    transition: 'background var(--dur-fast) var(--ease-out),color var(--dur-fast) var(--ease-out),border-color var(--dur-fast) var(--ease-out)',
    boxSizing: 'border-box',
    ...style
  };
  const ev = {
    onMouseEnter: () => !disabled && setH(true),
    onMouseLeave: () => {
      setH(false);
      setA(false);
    },
    onMouseDown: () => setA(true),
    onMouseUp: () => setA(false),
    onClick: disabled ? undefined : onClick,
    style: s
  };
  const isz = size === 'sm' ? 16 : size === 'lg' ? 22 : 18;
  const kids = [iconLeft && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    key: "l",
    name: iconLeft,
    size: isz
  }), children && /*#__PURE__*/React.createElement("span", {
    key: "c"
  }, children), iconRight && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    key: "r",
    name: iconRight,
    size: isz
  })];
  return href ? /*#__PURE__*/React.createElement("a", _extends({
    href: disabled ? undefined : href
  }, ev), kids) : /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled
  }, ev), kids);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/actions/IconButton.jsx
try { (() => {
const {
  useState
} = React;
function IconButton({
  icon,
  label,
  variant = 'secondary',
  size = 'md',
  disabled = false,
  onClick,
  style
}) {
  const [h, setH] = useState(false);
  const d = size === 'sm' ? 32 : size === 'lg' ? 56 : 44;
  const v = {
    primary: {
      bg: h ? 'var(--red)' : 'var(--ink)',
      fg: 'var(--paper)',
      bd: h ? 'var(--red)' : 'var(--ink)'
    },
    secondary: {
      bg: h ? 'var(--ink)' : 'transparent',
      fg: h ? 'var(--paper)' : 'var(--ink)',
      bd: 'var(--ink)'
    },
    ghost: {
      bg: h ? 'var(--paper-2)' : 'transparent',
      fg: 'var(--ink)',
      bd: 'transparent'
    },
    inverse: {
      bg: h ? 'var(--paper)' : 'transparent',
      fg: h ? 'var(--ink)' : 'var(--paper)',
      bd: 'var(--paper)'
    }
  }[variant];
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": label,
    title: label,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => !disabled && setH(true),
    onMouseLeave: () => setH(false),
    style: {
      width: d,
      height: d,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 0,
      background: v.bg,
      color: v.fg,
      border: `2px solid ${v.bd}`,
      borderRadius: 0,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .4 : 1,
      transition: 'all var(--dur-fast) var(--ease-out)',
      boxSizing: 'border-box',
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: size === 'sm' ? 16 : size === 'lg' ? 24 : 20
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/display/Badge.jsx
try { (() => {
const T = {
  neutral: ['var(--paper-2)', 'var(--ink)'],
  success: ['var(--status-success-bg)', 'var(--status-success)'],
  warning: ['var(--status-warning-bg)', 'var(--status-warning)'],
  danger: ['var(--status-danger-bg)', 'var(--status-danger)'],
  labour: ['var(--red)', 'var(--white)'],
  climate: ['var(--green)', 'var(--white)'],
  land: ['var(--ink)', 'var(--paper)'],
  ink: ['var(--ink)', 'var(--paper)']
};
function Badge({
  tone = 'neutral',
  dot = false,
  children,
  style
}) {
  const [bg, fg] = T[tone] || T.neutral;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      height: 22,
      padding: '0 8px',
      background: bg,
      color: fg,
      font: 'var(--type-kicker)',
      fontSize: 11,
      letterSpacing: 'var(--tracking-kicker)',
      textTransform: 'uppercase',
      whiteSpace: 'nowrap',
      ...style
    }
  }, dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: 'var(--radius-full)',
      background: 'currentColor'
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Badge.jsx", error: String((e && e.message) || e) }); }

// components/display/Card.jsx
try { (() => {
const {
  useState
} = React;
const PB = {
  labour: 'var(--red)',
  climate: 'var(--green)',
  land: 'var(--ink)'
};
function Card({
  kicker,
  title,
  excerpt,
  meta,
  image,
  imageAlt = '',
  pillar,
  href,
  onClick,
  variant = 'outline',
  children,
  style
}) {
  const [h, setH] = useState(false);
  const act = !!(href || onClick);
  const inv = variant === 'inverse';
  const Tag = href ? 'a' : 'div';
  return /*#__PURE__*/React.createElement(Tag, {
    href: href,
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: 'flex',
      flexDirection: 'column',
      background: inv ? 'var(--ink)' : variant === 'flat' ? 'transparent' : 'var(--white)',
      color: inv ? 'var(--paper)' : 'var(--ink)',
      border: variant === 'flat' ? 'none' : '2px solid var(--ink)',
      textDecoration: 'none',
      cursor: act ? 'pointer' : 'default',
      boxShadow: act && h && variant !== 'flat' ? 'var(--shadow-hard)' : 'none',
      transform: act && h && variant !== 'flat' ? 'translate(-3px,-3px)' : 'none',
      borderTop: variant === 'flat' ? '1px solid var(--ink-200)' : undefined,
      transition: 'transform var(--dur-fast) var(--ease-out),box-shadow var(--dur-fast) var(--ease-out)',
      boxSizing: 'border-box',
      ...style
    }
  }, pillar && variant !== 'flat' && /*#__PURE__*/React.createElement("div", {
    style: {
      height: 8,
      background: PB[pillar]
    }
  }), image && /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '16/10',
      background: 'var(--paper-3)',
      overflow: 'hidden',
      borderBottom: variant === 'flat' ? 'none' : '2px solid var(--ink)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: imageAlt,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block',
      filter: 'grayscale(1) contrast(1.1)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      padding: variant === 'flat' ? '20px 0 0' : 20,
      flex: 1
    }
  }, kicker && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'center',
      flexWrap: 'wrap'
    }
  }, typeof kicker === 'string' ? /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-kicker)',
      letterSpacing: 'var(--tracking-kicker)',
      textTransform: 'uppercase',
      color: inv ? 'var(--ink-300)' : variant === 'flat' && pillar ? PB[pillar] : 'var(--fg-3)'
    }
  }, kicker) : kicker), title && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-h3)',
      textDecoration: act && h ? 'underline' : 'none',
      textDecorationThickness: 2,
      textUnderlineOffset: 4,
      textWrap: 'pretty'
    }
  }, title), excerpt && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--weight-regular) 16px/1.5 var(--font-serif)',
      color: inv ? 'var(--ink-300)' : 'var(--fg-2)',
      textWrap: 'pretty'
    }
  }, excerpt), children, meta && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      paddingTop: 6,
      font: 'var(--type-small)',
      color: inv ? 'var(--ink-400)' : 'var(--fg-3)'
    }
  }, meta)));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Card.jsx", error: String((e && e.message) || e) }); }

// components/display/Tag.jsx
try { (() => {
const {
  useState
} = React;
function Tag({
  selected = false,
  onClick,
  onRemove,
  children,
  style
}) {
  const [h, setH] = useState(false);
  const fill = selected || h && onClick;
  return /*#__PURE__*/React.createElement("span", {
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    role: onClick ? 'button' : undefined,
    "aria-pressed": onClick ? selected : undefined,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      height: 32,
      padding: onRemove ? '0 6px 0 12px' : '0 12px',
      border: '1px solid var(--ink)',
      borderRadius: 'var(--radius-full)',
      background: selected ? 'var(--ink)' : h && onClick ? 'var(--paper-2)' : 'transparent',
      color: selected ? 'var(--paper)' : 'var(--ink)',
      font: 'var(--weight-medium) 14px/1 var(--font-ui)',
      cursor: onClick ? 'pointer' : 'default',
      transition: 'background var(--dur-fast) var(--ease-out)',
      userSelect: 'none',
      boxSizing: 'border-box',
      ...style
    }
  }, children, onRemove && /*#__PURE__*/React.createElement("span", {
    role: "button",
    "aria-label": "Remove",
    onClick: e => {
      e.stopPropagation();
      onRemove();
    },
    style: {
      display: 'flex',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 14
  })));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
const {
  useEffect
} = React;
function Dialog({
  open,
  title,
  kicker,
  onClose,
  actions,
  width = 520,
  children
}) {
  useEffect(() => {
    if (!open) return;
    const k = e => e.key === 'Escape' && onClose && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, onClose]);
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      background: 'rgba(0,0,0,.55)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-modal": "true",
    onClick: e => e.stopPropagation(),
    style: {
      width: '100%',
      maxWidth: width,
      background: 'var(--white)',
      border: '2px solid var(--ink)',
      boxShadow: 'var(--shadow-hard)',
      color: 'var(--ink)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 16,
      padding: '20px 20px 0 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      paddingTop: 4
    }
  }, kicker && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-kicker)',
      letterSpacing: 'var(--tracking-kicker)',
      textTransform: 'uppercase',
      color: 'var(--red)',
      marginBottom: 8
    }
  }, kicker), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-h3)',
      fontSize: 26
    }
  }, title)), onClose && /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "x",
    label: "Close",
    variant: "ghost",
    size: "sm",
    onClick: onClose
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 24px 24px',
      font: 'var(--weight-regular) 17px/1.55 var(--font-serif)',
      color: 'var(--fg-2)'
    }
  }, children), actions && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 12,
      padding: '16px 24px',
      borderTop: '1px solid var(--ink-200)',
      background: 'var(--paper)'
    }
  }, actions)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
const I = {
  success: ['check-circle-2', 'var(--green-100)'],
  error: ['alert-triangle', 'var(--red)'],
  info: ['info', 'var(--paper)']
};
function Toast({
  tone = 'info',
  children,
  actionLabel,
  onAction,
  onClose,
  style
}) {
  const [ic, c] = I[tone] || I.info;
  return /*#__PURE__*/React.createElement("div", {
    role: "status",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      minWidth: 300,
      maxWidth: 480,
      padding: '12px 12px 12px 16px',
      background: 'var(--ink)',
      color: 'var(--paper)',
      boxShadow: 'var(--shadow-hard-sm)',
      font: 'var(--type-ui)',
      fontWeight: 400,
      boxSizing: 'border-box',
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: ic,
    size: 20,
    color: c
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, children), actionLabel && /*#__PURE__*/React.createElement("button", {
    onClick: onAction,
    style: {
      background: 'none',
      border: 0,
      color: 'var(--paper)',
      font: 'var(--weight-bold) 13px/1 var(--font-ui)',
      letterSpacing: '.04em',
      textTransform: 'uppercase',
      textDecoration: 'underline',
      textUnderlineOffset: 3,
      cursor: 'pointer',
      padding: '4px'
    }
  }, actionLabel), onClose && /*#__PURE__*/React.createElement("button", {
    "aria-label": "Dismiss",
    onClick: onClose,
    style: {
      background: 'none',
      border: 0,
      color: 'var(--ink-300)',
      cursor: 'pointer',
      display: 'flex',
      padding: 4
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 16
  })));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
const {
  useState
} = React;
function Tooltip({
  content,
  placement = 'top',
  children
}) {
  const [o, setO] = useState(false);
  const pos = placement === 'bottom' ? {
    top: 'calc(100% + 8px)'
  } : {
    bottom: 'calc(100% + 8px)'
  };
  return /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      display: 'inline-flex'
    },
    onMouseEnter: () => setO(true),
    onMouseLeave: () => setO(false),
    onFocus: () => setO(true),
    onBlur: () => setO(false)
  }, children, o && /*#__PURE__*/React.createElement("span", {
    role: "tooltip",
    style: {
      position: 'absolute',
      left: '50%',
      transform: 'translateX(-50%)',
      ...pos,
      zIndex: 50,
      background: 'var(--ink)',
      color: 'var(--paper)',
      padding: '6px 10px',
      font: 'var(--weight-medium) 13px/1.3 var(--font-ui)',
      whiteSpace: 'nowrap',
      pointerEvents: 'none'
    }
  }, content));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
const {
  useState
} = React;
function Checkbox({
  label,
  description,
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  name,
  value,
  style
}) {
  const [inner, setInner] = useState(defaultChecked);
  const on = checked !== undefined ? checked : inner;
  const toggle = () => {
    if (disabled) return;
    const n = !on;
    if (checked === undefined) setInner(n);
    onChange && onChange(n, value);
  };
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .45 : 1,
      ...style
    },
    onClick: e => {
      e.preventDefault();
      toggle();
    }
  }, /*#__PURE__*/React.createElement("span", {
    role: "checkbox",
    "aria-checked": on,
    tabIndex: 0,
    onKeyDown: e => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        toggle();
      }
    },
    style: {
      width: 20,
      height: 20,
      flexShrink: 0,
      marginTop: 1,
      boxSizing: 'border-box',
      border: '2px solid var(--ink)',
      borderRadius: 0,
      background: on ? 'var(--ink)' : 'var(--white)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'background var(--dur-fast) var(--ease-out)'
    }
  }, on && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 14,
    strokeWidth: 3,
    color: "var(--paper)"
  })), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      font: 'var(--type-ui)',
      color: 'var(--fg-1)'
    }
  }, label), description && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      font: 'var(--type-small)',
      color: 'var(--fg-3)',
      marginTop: 2
    }
  }, description)));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState
} = React;
const lab = {
  font: 'var(--type-kicker)',
  letterSpacing: 'var(--tracking-kicker)',
  textTransform: 'uppercase',
  color: 'var(--fg-1)',
  display: 'block',
  marginBottom: 8
};
const hintS = e => ({
  font: 'var(--type-small)',
  color: e ? 'var(--status-danger)' : 'var(--fg-3)',
  marginTop: 6
});
function Input({
  label,
  hint,
  error,
  placeholder,
  value,
  defaultValue,
  onChange,
  type = 'text',
  icon,
  disabled = false,
  multiline = false,
  rows = 4,
  id,
  style
}) {
  const [f, setF] = useState(false);
  const iid = id || (label ? 'in-' + label.replace(/\W+/g, '-').toLowerCase() : undefined);
  const box = {
    display: 'flex',
    alignItems: multiline ? 'flex-start' : 'center',
    gap: 10,
    minHeight: 'var(--control-h-md)',
    padding: multiline ? '12px 14px' : '0 14px',
    background: disabled ? 'var(--paper-2)' : 'var(--white)',
    border: `1px solid ${error ? 'var(--status-danger)' : 'var(--ink)'}`,
    borderRadius: 'var(--radius-1)',
    outline: f ? '2px solid var(--focus-ring)' : 'none',
    outlineOffset: 1,
    boxSizing: 'border-box'
  };
  const inp = {
    flex: 1,
    minWidth: 0,
    border: 0,
    outline: 0,
    background: 'transparent',
    font: 'var(--type-ui)',
    fontWeight: 400,
    color: 'var(--fg-1)',
    padding: 0,
    resize: 'vertical'
  };
  const p = {
    id: iid,
    placeholder,
    value,
    defaultValue,
    onChange,
    disabled,
    onFocus: () => setF(true),
    onBlur: () => setF(false),
    style: inp
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      opacity: disabled ? .6 : 1,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: iid,
    style: lab
  }, label), /*#__PURE__*/React.createElement("div", {
    style: box
  }, icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 18,
    color: "var(--fg-3)"
  }), multiline ? /*#__PURE__*/React.createElement("textarea", _extends({
    rows: rows
  }, p)) : /*#__PURE__*/React.createElement("input", _extends({
    type: type
  }, p))), (error || hint) && /*#__PURE__*/React.createElement("div", {
    style: hintS(error)
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
const {
  useState
} = React;
function Radio({
  label,
  description,
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  name,
  value,
  style
}) {
  const [inner, setInner] = useState(defaultChecked);
  const on = checked !== undefined ? checked : inner;
  const toggle = () => {
    if (disabled) return;
    if (on && checked === undefined) return;
    const n = true;
    if (checked === undefined) setInner(n);
    onChange && onChange(n, value);
  };
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .45 : 1,
      ...style
    },
    onClick: e => {
      e.preventDefault();
      toggle();
    }
  }, /*#__PURE__*/React.createElement("span", {
    role: "radio",
    "aria-checked": on,
    tabIndex: 0,
    onKeyDown: e => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        toggle();
      }
    },
    style: {
      width: 20,
      height: 20,
      flexShrink: 0,
      marginTop: 1,
      boxSizing: 'border-box',
      border: '2px solid var(--ink)',
      borderRadius: 'var(--radius-full)',
      background: 'var(--white)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'background var(--dur-fast) var(--ease-out)'
    }
  }, on && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 10,
      height: 10,
      borderRadius: 'var(--radius-full)',
      background: 'var(--ink)'
    }
  })), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      font: 'var(--type-ui)',
      color: 'var(--fg-1)'
    }
  }, label), description && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      font: 'var(--type-small)',
      color: 'var(--fg-3)',
      marginTop: 2
    }
  }, description)));
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
const {
  useState
} = React;
const lab = {
  font: 'var(--type-kicker)',
  letterSpacing: 'var(--tracking-kicker)',
  textTransform: 'uppercase',
  color: 'var(--fg-1)',
  display: 'block',
  marginBottom: 8
};
const hintS = e => ({
  font: 'var(--type-small)',
  color: e ? 'var(--status-danger)' : 'var(--fg-3)',
  marginTop: 6
});
function Select({
  label,
  hint,
  error,
  options = [],
  value,
  defaultValue,
  onChange,
  placeholder,
  disabled = false,
  id,
  style
}) {
  const [f, setF] = useState(false);
  const iid = id || (label ? 'sel-' + label.replace(/\W+/g, '-').toLowerCase() : undefined);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      opacity: disabled ? .6 : 1,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: iid,
    style: lab
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("select", {
    id: iid,
    value: value,
    defaultValue: defaultValue,
    onChange: onChange,
    disabled: disabled,
    onFocus: () => setF(true),
    onBlur: () => setF(false),
    style: {
      appearance: 'none',
      WebkitAppearance: 'none',
      width: '100%',
      height: 'var(--control-h-md)',
      padding: '0 40px 0 14px',
      background: disabled ? 'var(--paper-2)' : 'var(--white)',
      border: `1px solid ${error ? 'var(--status-danger)' : 'var(--ink)'}`,
      borderRadius: 'var(--radius-1)',
      outline: f ? '2px solid var(--focus-ring)' : 'none',
      outlineOffset: 1,
      font: 'var(--type-ui)',
      fontWeight: 400,
      color: 'var(--fg-1)',
      cursor: 'pointer'
    }
  }, placeholder && /*#__PURE__*/React.createElement("option", {
    value: ""
  }, placeholder), options.map(o => typeof o === 'string' ? /*#__PURE__*/React.createElement("option", {
    key: o,
    value: o
  }, o) : /*#__PURE__*/React.createElement("option", {
    key: o.value,
    value: o.value
  }, o.label))), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-down",
    size: 18,
    style: {
      position: 'absolute',
      right: 12,
      top: '50%',
      transform: 'translateY(-50%)',
      pointerEvents: 'none'
    }
  })), (error || hint) && /*#__PURE__*/React.createElement("div", {
    style: hintS(error)
  }, error || hint));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
const {
  useState
} = React;
function Switch({
  label,
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  style
}) {
  const [inner, setInner] = useState(defaultChecked);
  const on = checked !== undefined ? checked : inner;
  const t = () => {
    if (disabled) return;
    if (checked === undefined) setInner(!on);
    onChange && onChange(!on);
  };
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .45 : 1,
      ...style
    },
    onClick: e => {
      e.preventDefault();
      t();
    }
  }, /*#__PURE__*/React.createElement("span", {
    role: "switch",
    "aria-checked": on,
    tabIndex: 0,
    onKeyDown: e => {
      if (e.key === ' ') {
        e.preventDefault();
        t();
      }
    },
    style: {
      position: 'relative',
      width: 44,
      height: 24,
      boxSizing: 'border-box',
      borderRadius: 'var(--radius-full)',
      border: '2px solid var(--ink)',
      background: on ? 'var(--ink)' : 'var(--white)',
      transition: 'background var(--dur-base) var(--ease-out)',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 2,
      left: on ? 22 : 2,
      width: 16,
      height: 16,
      borderRadius: 'var(--radius-full)',
      background: on ? 'var(--paper)' : 'var(--ink)',
      transition: 'left var(--dur-base) var(--ease-out)'
    }
  })), label && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-ui)',
      color: 'var(--fg-1)'
    }
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
const {
  useState
} = React;
function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  style
}) {
  const [inner, setInner] = useState(defaultValue ?? (items[0] && items[0].id));
  const cur = value !== undefined ? value : inner;
  const [hv, setHv] = useState(null);
  return /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    style: {
      display: 'flex',
      gap: 28,
      borderBottom: '1px solid var(--ink)',
      overflowX: 'auto',
      ...style
    }
  }, items.map(it => {
    const on = it.id === cur;
    return /*#__PURE__*/React.createElement("button", {
      key: it.id,
      role: "tab",
      "aria-selected": on,
      onClick: () => {
        if (value === undefined) setInner(it.id);
        onChange && onChange(it.id);
      },
      onMouseEnter: () => setHv(it.id),
      onMouseLeave: () => setHv(null),
      style: {
        background: 'none',
        border: 0,
        padding: '12px 0',
        marginBottom: -1,
        borderBottom: `4px solid ${on ? 'var(--ink)' : hv === it.id ? 'var(--ink-300)' : 'transparent'}`,
        font: 'var(--weight-bold) 15px/1 var(--font-ui)',
        letterSpacing: '.04em',
        textTransform: 'uppercase',
        color: on ? 'var(--ink)' : 'var(--fg-3)',
        cursor: 'pointer',
        whiteSpace: 'nowrap',
        display: 'flex',
        gap: 8,
        alignItems: 'center'
      }
    }, it.label, it.count != null && /*#__PURE__*/React.createElement("span", {
      style: {
        font: 'var(--type-mono)',
        fontSize: 12,
        color: 'var(--fg-3)'
      }
    }, it.count));
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Article.jsx
try { (() => {
function Article({
  go,
  toast
}) {
  const {
    Button,
    IconButton,
    Badge,
    Dialog,
    Tooltip,
    Card
  } = window.SAFARDesignSystem_b4ecf7;
  const [cite, setCite] = React.useState(false);
  const p = window.SAFAR_DATA.pubs[0];
  const stat = (n, l) => /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '2px solid var(--ink)',
      paddingTop: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--weight-black) 48px/1 var(--font-display)'
    }
  }, n), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-small)',
      color: 'var(--fg-3)',
      marginTop: 6
    }
  }, l));
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    style: {
      ...wrap,
      paddingTop: 56
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      go('pubs');
    },
    style: {
      font: 'var(--type-small)',
      fontWeight: 600
    }
  }, "\u2190 Publications"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      margin: '28px 0 20px'
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "climate"
  }, "Climate"), /*#__PURE__*/React.createElement(Badge, {
    tone: "ink"
  }, "Field report")), /*#__PURE__*/React.createElement("h1", {
    style: {
      font: 'var(--type-display)',
      fontSize: 'clamp(44px,7vw,88px)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-display)',
      margin: 0,
      maxWidth: 1000
    }
  }, p.title), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--type-lede)',
      maxWidth: 760,
      color: 'var(--fg-2)',
      margin: '24px 0 32px'
    }
  }, p.excerpt), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      paddingBottom: 24,
      borderBottom: '1px solid var(--ink)',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-small)',
      color: 'var(--fg-3)',
      flex: 1
    }
  }, "14 October 2026 \xB7 Construction Workers\u2019 Collective & SAFAR \xB7 ", p.read, " read"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm",
    iconLeft: "quote",
    onClick: () => setCite(true)
  }, "Cite"), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    iconLeft: "download"
  }, "PDF \xB7 2.4 MB"), /*#__PURE__*/React.createElement(IconButton, {
    icon: "share-2",
    label: "Share",
    size: "sm",
    variant: "ghost"
  }))), /*#__PURE__*/React.createElement("section", {
    style: {
      ...wrap,
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1fr) minmax(0,68ch) minmax(0,1fr)',
      gap: 32,
      marginTop: 48
    }
  }, /*#__PURE__*/React.createElement("div", null), /*#__PURE__*/React.createElement("article", {
    style: {
      font: 'var(--type-body)'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 0
    }
  }, "Between March 2025 and August 2026, 140 construction workers across three cities recorded conditions on their sites twice a day. They measured ", /*#__PURE__*/React.createElement(Tooltip, {
    content: "Wet-bulb globe temperature \u2014 heat + humidity + sun"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      borderBottom: '1px dashed var(--ink)',
      cursor: 'help'
    }
  }, "WBGT")), ", counted breaks, and noted whether drinking water was on site."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))',
      gap: 24,
      margin: '40px 0'
    }
  }, stat('31.4°', 'Median afternoon WBGT'), stat('62%', 'Shifts with no shaded rest'), stat('1 in 3', 'Sites without drinking water')), /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'var(--type-h2)',
      margin: '48px 0 16px'
    }
  }, "What the workers asked for"), /*#__PURE__*/React.createElement("p", null, "The collective drafted four demands from the data: a mandatory pause above 30 \xB0C, water within 50 metres of every work face, paid heat days, and worker-run monitoring."), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: '40px 0',
      padding: '0 0 0 0',
      font: 'var(--weight-bold) 32px/1.2 var(--font-display)'
    }
  }, "\u201CWe always knew it was too hot. Now we can show the number.\u201D", /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-small)',
      color: 'var(--fg-3)',
      marginTop: 12
    }
  }, "\u2014 Site supervisor and co-researcher")), /*#__PURE__*/React.createElement(PhotoSlot, {
    label: "Photo: data-logging at a site (greyscale)",
    ratio: "16/9"
  })), /*#__PURE__*/React.createElement("div", null)), /*#__PURE__*/React.createElement("section", {
    style: {
      ...wrap,
      marginTop: 80
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'var(--type-h2)',
      borderBottom: '2px solid var(--ink)',
      paddingBottom: 12
    }
  }, "Related"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,260px),1fr))',
      gap: 24,
      marginTop: 24
    }
  }, window.SAFAR_DATA.pubs.slice(3, 6).map(r => /*#__PURE__*/React.createElement(Card, {
    key: r.id,
    variant: "flat",
    kicker: r.type,
    title: r.title,
    meta: r.date,
    onClick: () => window.scrollTo(0, 0)
  })))), /*#__PURE__*/React.createElement(Dialog, {
    open: cite,
    kicker: "Cite this",
    title: "How to cite",
    onClose: () => setCite(false),
    actions: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      size: "sm",
      onClick: () => setCite(false)
    }, "Cancel"), /*#__PURE__*/React.createElement(Button, {
      size: "sm",
      iconLeft: "copy",
      onClick: () => {
        setCite(false);
        toast('Citation copied');
      }
    }, "Copy"))
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-mono)',
      background: 'var(--paper)',
      padding: 14
    }
  }, "Construction Workers\u2019 Collective & SAFAR (2026). ", /*#__PURE__*/React.createElement("i", null, "Who carries the heat?"), " Field report no. 14. Shared Futures with Action Research.")));
}
window.Article = Article;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Article.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Chrome.jsx
try { (() => {
const {
  Button: SButton,
  IconButton: SIconButton,
  Input: SInput
} = window.SAFARDesignSystem_b4ecf7;
function SiteHeader({
  page,
  go
}) {
  const nav = [['home', 'Research'], ['pubs', 'Publications'], ['about', 'About'], ['join', 'Get involved']];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      background: 'var(--ink)',
      color: 'var(--paper)',
      position: 'sticky',
      top: 0,
      zIndex: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '0 var(--page-margin)',
      height: 72,
      display: 'flex',
      alignItems: 'center',
      gap: 40
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      go('home');
    },
    style: {
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-white.png",
    alt: "SAFAR",
    style: {
      height: 24
    }
  })), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 28,
      flex: 1,
      minWidth: 0,
      overflowX: 'auto'
    }
  }, nav.map(([id, l]) => /*#__PURE__*/React.createElement("a", {
    key: id,
    href: "#",
    onClick: e => {
      e.preventDefault();
      go(id === 'about' || id === 'join' ? 'home' : id);
    },
    style: {
      color: 'var(--paper)',
      font: 'var(--weight-bold) 14px/1 var(--font-ui)',
      letterSpacing: '.06em',
      textTransform: 'uppercase',
      textDecoration: page === id ? 'underline' : 'none',
      textUnderlineOffset: 8,
      textDecorationThickness: 3,
      textDecorationColor: 'var(--red)',
      whiteSpace: 'nowrap'
    }
  }, l))), /*#__PURE__*/React.createElement(SIconButton, {
    icon: "search",
    label: "Search",
    variant: "inverse",
    size: "sm"
  }), /*#__PURE__*/React.createElement(SButton, {
    variant: "accent",
    size: "sm"
  }, "Donate")));
}
function SiteFooter() {
  const col = (h, items) => /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-kicker)',
      letterSpacing: 'var(--tracking-kicker)',
      textTransform: 'uppercase',
      color: 'var(--ink-400)',
      marginBottom: 14
    }
  }, h), items.map(i => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      font: 'var(--type-ui)',
      fontWeight: 400,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: 'var(--paper)',
      textDecoration: 'none'
    }
  }, i))));
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--ink)',
      color: 'var(--paper)',
      marginTop: 96
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '64px var(--page-margin) 32px',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,180px),1fr))',
      gap: 40
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-h3)',
      marginBottom: 16,
      maxWidth: 360
    }
  }, "One dispatch a month from the field."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      maxWidth: 420
    }
  }, /*#__PURE__*/React.createElement(SInput, {
    placeholder: "you@union.org",
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(SButton, {
    variant: "accent"
  }, "Subscribe"))), col('Programmes', ['Labour', 'Climate', 'Land & commons']), col('Centre', ['About', 'People', 'Partners', 'Careers']), col('Follow', ['Newsletter', 'Instagram', 'LinkedIn'])), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container)',
      margin: '0 auto',
      padding: '24px var(--page-margin)',
      borderTop: '1px solid var(--ink-700)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-white.png",
    alt: "SAFAR",
    style: {
      height: 18
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-small)',
      color: 'var(--ink-400)'
    }
  }, "Shared Futures with Action Research \xB7 Work licensed CC BY 4.0")));
}
Object.assign(window, {
  SiteHeader,
  SiteFooter
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Chrome.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Home.jsx
try { (() => {
const DSH = window.SAFARDesignSystem_b4ecf7;
const kick = {
  font: 'var(--type-kicker)',
  letterSpacing: 'var(--tracking-kicker)',
  textTransform: 'uppercase'
};
const wrap = {
  maxWidth: 'var(--container)',
  margin: '0 auto',
  padding: '0 var(--page-margin)'
};
const PL = {
  labour: 'Labour',
  climate: 'Climate',
  land: 'Land'
};
function PhotoSlot({
  label,
  ratio = '4/3'
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: ratio,
      background: 'var(--paper-3)',
      display: 'flex',
      alignItems: 'flex-end',
      padding: 12,
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--type-mono)',
      fontSize: 12,
      color: 'var(--fg-3)'
    }
  }, label));
}
function Home({
  go
}) {
  const {
    Button,
    Card,
    Badge
  } = DSH;
  const pubs = window.SAFAR_DATA.pubs;
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--ink)',
      color: 'var(--paper)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...wrap,
      padding: '88px var(--page-margin) 96px',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,420px),1fr))',
      gap: 48,
      alignItems: 'end'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      ...kick,
      color: 'var(--red)',
      marginBottom: 24
    }
  }, "Action research on labour & climate"), /*#__PURE__*/React.createElement("h1", {
    style: {
      font: 'var(--type-display)',
      fontSize: 'clamp(48px,8vw,104px)',
      overflowWrap: 'break-word',
      letterSpacing: 'var(--tracking-display)',
      textTransform: 'uppercase',
      margin: 0
    }
  }, "Research with workers, not about them.")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--type-lede)',
      margin: '0 0 28px',
      color: 'var(--ink-300)'
    }
  }, "We build evidence alongside the people most exposed to a warming economy \u2014 and put it to work in policy, courts and unions."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "accent",
    iconRight: "arrow-right",
    onClick: () => go('article')
  }, "Latest report"), /*#__PURE__*/React.createElement(Button, {
    variant: "inverse",
    onClick: () => go('pubs')
  }, "All publications"))))), /*#__PURE__*/React.createElement("section", {
    style: {
      ...wrap,
      marginTop: 72
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,240px),1fr))',
      borderTop: '2px solid var(--ink)',
      borderLeft: '2px solid var(--ink)'
    }
  }, [['labour', 'Labour', 'Wages, safety and organising in informal and platform work.'], ['climate', 'Climate', 'Heat, water and disaster — measured where people work.'], ['land', 'Land & commons', 'Who keeps access to land in the energy transition.']].map(([k, t, d], i) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      padding: 28,
      borderRight: '2px solid var(--ink)',
      borderBottom: '2px solid var(--ink)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 8,
      background: `var(--pillar-${k})`,
      marginBottom: 20
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--type-h2)',
      fontSize: 32,
      marginBottom: 10
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--weight-regular) 17px/1.5 var(--font-serif)',
      color: 'var(--fg-2)'
    }
  }, d))))), /*#__PURE__*/React.createElement("section", {
    style: {
      ...wrap,
      marginTop: 96
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'end',
      borderBottom: '2px solid var(--ink)',
      paddingBottom: 16,
      marginBottom: 32
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'var(--type-h1)',
      margin: 0
    }
  }, "Latest"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    iconRight: "arrow-right",
    onClick: () => go('pubs')
  }, "All publications")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,260px),1fr))',
      gap: 24
    }
  }, pubs.slice(0, 3).map(p => /*#__PURE__*/React.createElement(Card, {
    key: p.id,
    pillar: p.pillar,
    kicker: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Badge, {
      tone: p.pillar
    }, PL[p.pillar]), /*#__PURE__*/React.createElement("span", {
      style: {
        ...kick,
        color: 'var(--fg-3)'
      }
    }, p.type)),
    title: p.title,
    excerpt: p.excerpt,
    meta: `${p.date} · ${p.read}`,
    onClick: () => go('article')
  })))), /*#__PURE__*/React.createElement("section", {
    style: {
      ...wrap,
      marginTop: 96,
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,360px),1fr))',
      gap: 48,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(PhotoSlot, {
    label: "Photo: worker-researchers in the field (greyscale)"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      ...kick,
      color: 'var(--red)',
      marginBottom: 16
    }
  }, "Our method"), /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'var(--type-h1)',
      margin: '0 0 20px'
    }
  }, "The people who do the work design the study."), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--type-body)',
      color: 'var(--fg-2)',
      margin: '0 0 24px'
    }
  }, "Every SAFAR project is co-designed with a workers\u2019 collective or community body. They set the questions, collect the data, and decide how it is used."), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    iconRight: "arrow-right"
  }, "How we work"))));
}
Object.assign(window, {
  Home,
  PhotoSlot,
  PL,
  kick,
  wrap
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Publications.jsx
try { (() => {
function Publications({
  go
}) {
  const {
    Tabs,
    Tag,
    Select,
    Input,
    Card,
    Badge
  } = window.SAFARDesignSystem_b4ecf7;
  const all = window.SAFAR_DATA.pubs;
  const [tab, setTab] = React.useState('all');
  const [pil, setPil] = React.useState([]);
  const tm = {
    rep: 'Field report',
    brf: 'Policy brief',
    wp: 'Working paper',
    data: 'Data'
  };
  const list = all.filter(p => (tab === 'all' || p.type === tm[tab]) && (!pil.length || pil.includes(p.pillar)));
  const tog = k => setPil(pil.includes(k) ? pil.filter(x => x !== k) : [...pil, k]);
  return /*#__PURE__*/React.createElement("main", {
    style: {
      ...wrap,
      paddingTop: 64
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...kick,
      color: 'var(--fg-3)',
      marginBottom: 12
    }
  }, "Publications"), /*#__PURE__*/React.createElement("h1", {
    style: {
      font: 'var(--type-h1)',
      fontSize: 'clamp(40px,6vw,72px)',
      textTransform: 'uppercase',
      margin: '0 0 32px'
    }
  }, "Evidence, in the open"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1fr) minmax(160px,240px)',
      gap: 16,
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement(Input, {
    icon: "search",
    placeholder: "Search reports, briefs and data"
  }), /*#__PURE__*/React.createElement(Select, {
    options: ['Newest first', 'Oldest first']
  })), /*#__PURE__*/React.createElement(Tabs, {
    value: tab,
    onChange: setTab,
    items: [{
      id: 'all',
      label: 'All',
      count: all.length
    }, {
      id: 'rep',
      label: 'Reports'
    }, {
      id: 'brf',
      label: 'Briefs'
    }, {
      id: 'wp',
      label: 'Working papers'
    }, {
      id: 'data',
      label: 'Data'
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      margin: '20px 0 32px',
      alignItems: 'center',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      ...kick,
      color: 'var(--fg-3)',
      marginRight: 8
    }
  }, "Programme"), Object.entries(PL).map(([k, l]) => /*#__PURE__*/React.createElement(Tag, {
    key: k,
    selected: pil.includes(k),
    onClick: () => tog(k)
  }, l))), list.length ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,260px),1fr))',
      gap: 24
    }
  }, list.map(p => /*#__PURE__*/React.createElement(Card, {
    key: p.id,
    pillar: p.pillar,
    kicker: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Badge, {
      tone: p.pillar
    }, PL[p.pillar]), /*#__PURE__*/React.createElement("span", {
      style: {
        ...kick,
        color: 'var(--fg-3)'
      }
    }, p.type)),
    title: p.title,
    excerpt: p.excerpt,
    meta: `${p.date} · ${p.read}`,
    onClick: () => go('article')
  }))) : /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '64px 0',
      font: 'var(--type-lede)',
      color: 'var(--fg-3)'
    }
  }, "Nothing matches those filters yet."));
}
window.Publications = Publications;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Publications.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/data.js
try { (() => {
window.SAFAR_DATA = {
  pubs: [{
    id: 'heat',
    pillar: 'climate',
    type: 'Field report',
    title: 'Who carries the heat?',
    excerpt: 'Construction workers in three cities logged shift temperatures, rest breaks and water access for eighteen months.',
    date: 'Oct 2026',
    read: '12 min'
  }, {
    id: 'kiln',
    pillar: 'labour',
    type: 'Policy brief',
    title: 'A floor for kiln wages',
    excerpt: 'Piece-rate pay on brick kilns falls below the statutory minimum in every district we surveyed.',
    date: 'Aug 2026',
    read: '6 pages'
  }, {
    id: 'commons',
    pillar: 'land',
    type: 'Working paper',
    title: 'Grazing commons after the solar park',
    excerpt: 'What happens to pastoral livelihoods when common land is leased for renewable energy.',
    date: 'Jun 2026',
    read: '34 pages'
  }, {
    id: 'gig',
    pillar: 'labour',
    type: 'Field report',
    title: 'Delivery riders and the monsoon',
    excerpt: 'Platform incentives push riders onto flooded roads. Riders told us how — and what would change it.',
    date: 'May 2026',
    read: '9 min'
  }, {
    id: 'water',
    pillar: 'climate',
    type: 'Data',
    title: 'Drinking water at work: a dataset',
    excerpt: 'Open data from 212 worksites, collected by worker-researchers.',
    date: 'Mar 2026',
    read: 'CSV · 1.2 MB'
  }, {
    id: 'just',
    pillar: 'land',
    type: 'Policy brief',
    title: 'Whose transition is it?',
    excerpt: 'Five tests for a just transition plan, drafted with coal-belt unions.',
    date: 'Feb 2026',
    read: '8 pages'
  }]
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/data.js", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
