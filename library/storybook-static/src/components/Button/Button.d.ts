declare const Button: ({ label, varient, icon, onClick }: ButtonProps) => import("react/jsx-runtime").JSX.Element;
interface ButtonProps {
    label: string;
    varient: 'primary' | 'secondary' | 'success' | 'loading';
    icon?: 'heart' | 'loading' | 'success';
    onClick?: () => void;
}
export default Button;
