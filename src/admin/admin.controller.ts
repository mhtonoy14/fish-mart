import { Controller, Get, Param, Body, Put, Post, Patch, Query, Delete, ParseIntPipe } from '@nestjs/common';
import { AdminService } from './admin.service';
import { AdminDTO } from './admindto';
import { DiscountDTO } from './discountdto';

@Controller()
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('admin')
  getHello(): string {
    return this.adminService.getHello();
  }

  @Get('student/:id/:name')
  getStudentByIdAndName(@Param ('id') id : number, @Param ('name') name : string): object {
    return this.adminService.getStudentByIdAndName(id, name);
  }

  @Get('student')
  findStudentByIdAndName(@Query ('id') id : number, @Query ('name') name : string): object {
    return this.adminService.findStudentByIdAndName(id, name);
  }

  @Post('create')
  createAdmin(@Body() mydata:AdminDTO): object {
    return this.adminService.createAdmin(mydata);
  }

  @Put('update/:id')
  updateStudent(@Param('id') id:number, @Body() mydata:AdminDTO): object {
    return this.adminService.updateStudent(id, mydata); 
  }

  @Patch('partialupdate/:id')
  updatePartialTeacher(@Param('id') id:number, @Body() mydata:Partial<AdminDTO>): object {
    return this.adminService.updatePartialTeacher(id, mydata);
  }

  @Delete('student/delete/:id')
  deleteStudent(@Param('id', ParseIntPipe) id:number): object {
    return this.adminService.deleteStudent(id);
  }

  @Delete('teacher/delete/:id')
  deleteTeacher(@Param('id', ParseIntPipe) id:number): object {
    return this.adminService.deleteTeacher(id);
  }

  @Delete('course/delete/:id')
  deleteCourse(@Param('id', ParseIntPipe) id:number): object {
    return this.adminService.deleteCourse(id);
  }

  @Patch('discount/:id')
  applyDiscount(@Param('id') id:number, @Body() mydata:DiscountDTO): object {
    return this.adminService.applyDiscount(id, mydata);
  }

  @Put('updatecourse/:id')
  updateCourse(@Param('id') id:number, @Body() mydata:object): object {
    return this.adminService.updateStudent(id, mydata); 
  }
}