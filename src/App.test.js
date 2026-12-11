import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { projects } from './data/projects';
import { experience } from './data/experience';
import { certifications } from './data/profile';

test('renders the name as the only page heading', () => {
  render(<App />);
  const headings = screen.getAllByRole('heading', { level: 1 });
  expect(headings).toHaveLength(1);
  expect(headings[0]).toHaveTextContent('Christopher Vinantius');
});

test('renders every project, experience entry, and certification', () => {
  render(<App />);
  projects.forEach((project) => {
    expect(screen.getByRole('heading', { name: project.title })).toBeInTheDocument();
  });
  experience.forEach((item) => {
    expect(screen.getByRole('heading', { name: item.role })).toBeInTheDocument();
  });
  certifications.forEach((cert) => {
    expect(screen.getByText(cert.title)).toBeInTheDocument();
  });
});

test('theme toggle switches dark mode on and off and remembers the choice', () => {
  document.documentElement.classList.remove('dark');
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Switch to dark mode' }));
  expect(document.documentElement).toHaveClass('dark');
  expect(localStorage.getItem('theme')).toBe('dark');

  fireEvent.click(screen.getByRole('button', { name: 'Switch to light mode' }));
  expect(document.documentElement).not.toHaveClass('dark');
  expect(localStorage.getItem('theme')).toBe('light');
});

test('every nav link points to a section that exists', () => {
  const { container } = render(<App />);
  container.querySelectorAll('nav a[href^="#"]').forEach((link) => {
    expect(container.querySelector(link.getAttribute('href'))).not.toBeNull();
  });
});
