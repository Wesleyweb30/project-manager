import { Body, Controller, Delete, Get, HttpCode, HttpException, HttpStatus, Param, ParseUUIDPipe, Post, Put } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { TaskDTO } from './tasks.dto';
import { ApiResponse } from '@nestjs/swagger';

@Controller({
    version: '1',
    path: 'projects/:projectId/tasks',
})
export class TasksController {
    constructor(private readonly tasksService: TasksService) { }

    @Get()
    @ApiResponse({
        type: [TaskDTO],
    })
    findAllByProject(
        @Param('projectId', ParseUUIDPipe) projectId: string,
    ){

        return this.tasksService.findAllByProject(projectId);
    }

    @Post()
    @ApiResponse({
        type: TaskDTO,
    })
    create(
        @Param('projectId', ParseUUIDPipe) projectId: string,
        @Body() data: TaskDTO,
    ){
        return this.tasksService.create(projectId, data);
    }

    @Get(':taskId')
    @ApiResponse({
        type: TaskDTO,
    })
    async findOne(
        @Param('projectId', ParseUUIDPipe) projectId: string,
        @Param('taskId', ParseUUIDPipe) taskId: string,
    ){  
        const task = await this.tasksService.findById(projectId, taskId);
        
        if(!task){
            throw new HttpException('Task not found', HttpStatus.NOT_FOUND);
        }

        return task;
    }

    @Put(':taskId')
    @ApiResponse({
        type: TaskDTO,
    })
    async update(
        @Param('projectId', ParseUUIDPipe) projectId: string,
        @Param('taskId', ParseUUIDPipe) taskId: string,
        @Body() data: TaskDTO,
    ){
        const task = await this.tasksService.update(projectId, taskId, data);

        if(!task ){
            throw new HttpException('Task not found', HttpStatus.NOT_FOUND);
        }

        return task;
    }


    @Delete(':taskId')
    @ApiResponse({
        status: HttpStatus.NO_CONTENT,
    })
    @HttpCode(HttpStatus.NO_CONTENT)
    async remove(
        @Param('projectId', ParseUUIDPipe) projectId: string,
        @Param('taskId', ParseUUIDPipe) taskId: string,
    ){
        const task = await this.tasksService.findById(projectId, taskId);

        if(!task){
            throw new HttpException('Task not found', HttpStatus.NOT_FOUND);
        }
        
        return this.tasksService.remove(projectId, taskId);
    }

}
