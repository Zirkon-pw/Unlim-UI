import React from 'react';
import styled from 'styled-components';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
}

const StyledButton = styled.button`
    width: 48px;
    height: 48px;

    border-radius: 8px;
    border: 2px solid #000; // или var(--border-thick)

    background: #fff;
    color: #000;

    cursor: pointer;

    display: flex;
    align-items: center;
    justify-content: center;

    transition: all 0.1s ease;

    &:hover {
        background: #000;
        color: #fff;
        transform: translateY(-2px);
        box-shadow: 4px 4px 0 #ccc;
    }

    &:active {
        transform: translateY(0);
        box-shadow: 0 0 0;
    }
`;

export const Button: React.FC<ButtonProps> = ({ children, ...props }) => {
    return (
        <StyledButton {...props}>
            {children}
        </StyledButton>
    );
};
