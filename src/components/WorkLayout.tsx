import { useRef } from 'react';
import { Outlet } from 'react-router-dom';
import { Footer } from './Footer';
import { WorkHeader } from './WorkHeader';
import { useEditorialReveal } from '../hooks/useEditorialReveal';

export function WorkLayout() {
  const headerWrapRef = useRef<HTMLDivElement | null>(null);
  useEditorialReveal(headerWrapRef);

  return (
    <>
      <div ref={headerWrapRef}>
        <WorkHeader />
      </div>
      <Outlet />
      <Footer />
    </>
  );
}
