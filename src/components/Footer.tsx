const Footer = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border py-8 px-6">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg gold-gradient flex items-center justify-center font-display font-bold text-primary-foreground text-xs">A</div>
          <span className="font-display font-bold text-foreground text-sm">Ammar ERP</span>
        </div>
        <p className="text-muted-foreground text-xs">© {new Date().getFullYear()} Ammar Saleem. All rights reserved.</p>
        <div className="flex gap-3">
          {["home", "about", "services", "contact"].map((id) => (
            <button key={id} onClick={() => scrollTo(id)} className="text-muted-foreground text-xs hover:text-primary transition-colors capitalize">
              {id}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
