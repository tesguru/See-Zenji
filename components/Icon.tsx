const paths = {
  card: "M3 8h15v11H3zM3 12h15M7 8V5h14v11h-3",
  mobile: "M7 3h10v18H7zM10 17h4",
  host: "M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM3 21a7 7 0 0 1 14 0M19 8v6M16 11h6",
  calendar: "M4 5h16v15H4zM4 10h16M8 3v4M16 3v4M12 13v5M9.5 15.5h5",
  receipt: "M6 3h8l4 4v14H6zM12 10v7M9 14l3 3 3-3",
  home: "M3 10.5 12 3l9 7.5V21H3zM9 21v-6h6v6",
  bag: "M6 8V6a6 6 0 1 1 12 0v2M4 8h16l-1 13H5L4 8z",
  heart: "M12 21s-7-4.4-9.3-9A5.3 5.3 0 0 1 12 7a5.3 5.3 0 0 1 9.3 5c-2.3 4.6-9.3 9-9.3 9Z",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v5l3 2",
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg className="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden>
      <path d={paths[name]} />
    </svg>
  );
}
