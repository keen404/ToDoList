Idea to design data structure
    Todo Item ถูกห่อด้วย Todo 
    Todo ถูกห่อด้วย Project
    project > todo > todoitem
    -สามารถจัดการObjectลูกๆผ่านProjectได้
    -ต่อยอดในการแยกProjectหลายๆอันได้ 
    ** Projectไม่จำเป็นต้องมี ดังนั้นRefactorในอนาคตสามารถเหลือแค่ todo > todoitem ก็เพียงพอแล้ว


Problem: Commit Node_modules and Dist
Solution: run following command 
1.git rm -r --cached node_modules
2.git commit -m "Remove and ignore node_modules",
ref:https://dev.to/momentum/what-to-do-if-you-accidentally-committed-your-nodemodules-323o

Problem: ฟังก์ชั่นลบทำงานไม่ถูกต้อง อันเนื่องจากไม่เทสก่อน
Solution: ใช้หลักการเทส Boundary Value Analysis หรือ Equivalence Partitioning เพื่อตรวจเสมอ

feat(html): add semantic layout and popover dialogs
fix(logic): correct splice delete count in project class
style(css): build responsive sidebar and main grid layout
refactor(logic): rename classes to PascalCase and add unique IDs
docs(readme): add test checklist and commit guidelines

Todo 12/16/69
[] ร่างแบบDialogของProjects #done
[] ทำDialogของปุ่มProjects #done
[] ให้ class & id กับ element #done
[] จัดLayout ด้วยCSS #done

Todo 12/17/69 - 12/18/69
[] เพิ่มไอดีให้Object ใน JS แก้ปัญหาลบไอเทมชื่อซ้ำ
[] Feat: Button to create TodoItem & Todos

Todo Unknown
[] ระบบ localStorage (Save & Load + คืนค่า Method ให้คลาส)
[] Feat: Expand & Edit รายละเอียดTodo Item
[] Feat: Delete & Toggle Complete (TodoItem & Projects)
[] Styling Overall Page
[] Deploy Github & Host its
[] Write README.md (OOP Architecture & Test Checklist)