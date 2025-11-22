import React from 'react';
import { CardContainer, CardTitle, CardBody } from './styles';

interface Props {
  title: string;
  body: string;
}

export default function PostCard({ title, body }: Props) {
  return (
    <CardContainer>
      <CardTitle numberOfLines={1}>{title}</CardTitle>
      <CardBody numberOfLines={3}>{body}</CardBody>
    </CardContainer>
  );
}
