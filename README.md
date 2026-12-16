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


Todo 
[] ร่างแบบDialogของProjects #done
[] ทำDialogของปุ่มProjects #done
[] give element class & id
[] จัดLayout ด้วยCSS

