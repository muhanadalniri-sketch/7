'use client';
import React from 'react';
import clsx from 'clsx';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  theme?: 'oman'|'nama';
  children: React.ReactNode;
};

export default function ConcaveBevelButton({ theme='oman', children, className, ...rest }: Props) {
  return (
    <button
      data-theme={theme}
      className={clsx('concave', className)}
      {...rest}
    >
      {children}
    </button>
  );
}
