import { HttpException, InternalServerErrorException } from '@nestjs/common';

export const handleControllerGenericErrors = (error: unknown): never => {
  if (error instanceof HttpException) throw error;
  throw new InternalServerErrorException();
};
