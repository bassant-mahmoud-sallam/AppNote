import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup,FormsModule,ReactiveFormsModule, Validators } from '@angular/forms';
import { Note } from '../../../core/services/note/note';
import { Inote } from '../../../core/interfaces/inote';
import { SearchpipePipe } from '../../../shared/pipes/searchpipe-pipe';

@Component({
  selector: 'app-home',
  imports: [ReactiveFormsModule , SearchpipePipe , FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnInit{
  text:string = '';
  listUserNotes:Inote[] =[];

  private readonly formBuilder = inject(FormBuilder);
  private readonly note = inject(Note);

  addNoteForm:FormGroup = this.formBuilder.group({
    title:[null , [Validators.required]],
    content:[null , [Validators.required]]
  });
  updateNoteForm:FormGroup = this.formBuilder.group({
    _id:[null],
    title:[null , [Validators.required]],
    content:[null , [Validators.required]]
  })

  ngOnInit(): void {
    this.getUserNotes();
  }

  //show userNotes
  getUserNotes():void {
    this.note.getUserNotes().subscribe({
      next:((res) => {
        console.log(res);
        if(res.msg == 'done') {
          this.listUserNotes = res.notes
        }
      }),
      error:((err) => {
        // because appear error when delete last note
        this.listUserNotes = [];
        //console.log(err);
      })
    })
  }

  // add note
  addNote():void {
    if(this.addNoteForm.valid) {
      // call api
      this.note.addNote(this.addNoteForm.value).subscribe({
        next:((res) => {
          console.log(res);
          // update listUserNote
          this.getUserNotes();
        }),
        error:((err) => {
          console.log(err);
        })
      });

      // reset form
      this.addNoteForm.reset();
    }
  }

  // delete note
  deleteNote(id:string): void {
    // call api
    this.note.deleteNote(id).subscribe({
      next:((res) => {
        console.log(res);
        if(res.msg === 'done') {
          this.getUserNotes();
        }

      }),
      error:((err) => {
        console.log(err);
      })
    })
  }


  patchValues(note:any):void {
    this.updateNoteForm.patchValue(note);
    console.log(this.updateNoteForm.value) //{_id: '68dd5e196a13f5c784134122', title: 'B', content: 'bbbbbbbbbbbbb'}
  }



  updateNote():void {
    const {_id , title , content} = this.updateNoteForm.value;
    // console.log(_id)
    // console.log(title)
    // console.log(content)
    // call api
    this.note.updateNote({title , content} , _id).subscribe({
      next:((res) => {
        console.log(res);
        if(res.msg === 'done') {
          this.getUserNotes();
        }
      }),
      error:((err) => {
        console.log(err);
      })
    })

  }

}
