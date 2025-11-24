import { PartialType } from '@nestjs/mapped-types';
import { CreateTaskDto } from './create-task.dto';

export class UpdateTaskDto extends PartialType(CreateTaskDto) {
readonly descriotion: string,
readonly author: string,
readonly price: number,
reaonmly name: string,
}
