export default function GlassCard({ children, className = '', onClick }) {
    return (
        <div
            className={`glass-card rounded-xl ${className}`}
            onClick={onClick}
        >
            {children}
        </div>
    );
}
