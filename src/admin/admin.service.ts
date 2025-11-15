import { Injectable } from '@nestjs/common';
import { DiscountDTO } from './discountdto';

@Injectable()
export class AdminService {
  getHello(): string {
    return 'Hello Admin!';
  }
  getStudentByIdAndName(id:number, name:string): object {
    return { id: id, name: name };
  }
  findStudentByIdAndName(id:number, name:string): object {
    return { id: id, name: name };
  }
  createAdmin(mydata:object): object {
    return {message: `Admin Created Successfully`, data: mydata};
  }
  updateStudent(id:number, mydata:object): object {
    return mydata;
  }
  updatePartialTeacher(id:number, mydata:object): object {
    return {message: `Teacher with id ${id} updated successfully`};
  }
  deleteTeacher(id:number): object {
    return {message: `Teacher with id ${id} deleted successfully`};
  }
  deleteStudent(id:number): object {
    return {message: `Student with id ${id} deleted successfully`};
  }
  deleteCourse(id:number): object {
    return {message: `Course with id ${id} deleted successfully`};
  }
  applyDiscount(id:number, mydata:DiscountDTO): object {
    return {message: `Discount of ${mydata.discountRate}% applied to course with id ${id}`};
  }
  updateCourse(id:number, mydata:object): object {
    return {message: `Course with id ${id} updated successfully`, data: mydata};
  }
}

