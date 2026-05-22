interface CardProps {
    label: string;
    tags: string[];
    onClick?: () => void;
}
declare const Card: ({ label, tags, onClick }: CardProps) => import("react/jsx-runtime").JSX.Element;
export default Card;
