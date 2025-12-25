import { Github, Linkedin, Instagram } from 'lucide-react'

export default function Footer() {
    return (
        <footer className="py-12 border-t border-border bg-secondary mt-16">
            <div className="max-w-7xl mx-auto px-6 flex flex-col items-center gap-6">
                <div className="flex gap-6">
                    <a href="https://github.com/shantanu-saini" target="_blank" rel="noopener noreferrer" aria-label="Github" className="p-3 bg-background border border-border rounded-full text-muted-foreground hover:text-primary hover:border-primary hover:-translate-y-1 transition-all duration-200">
                        <Github size={20} />
                    </a>
                    <a href="https://linkedin.com/in/shantanu-saini" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-3 bg-background border border-border rounded-full text-muted-foreground hover:text-primary hover:border-primary hover:-translate-y-1 transition-all duration-200">
                        <Linkedin size={20} />
                    </a>
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="p-3 bg-background border border-border rounded-full text-muted-foreground hover:text-primary hover:border-primary hover:-translate-y-1 transition-all duration-200">
                        <Instagram size={20} />
                    </a>
                </div>
                <p className="text-muted-foreground text-sm">
                    © {new Date().getFullYear()} Made With ♥ by Shantanu Saini
                </p>
            </div>
        </footer>
    )
}
