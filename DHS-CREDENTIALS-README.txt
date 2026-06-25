# DESI HIGH SCHOOL -- PORTAL CREDENTIALS & README
## Babesa, Thimphu, Kingdom of Bhutan
## Generated: 30 May 2026

====================================================================
  IMPORTANT: Keep this document CONFIDENTIAL.
  Share individual credentials only with the person concerned.
  All users should change their default password after first login.
====================================================================


================================================================
  FILE STRUCTURE -- Keep all files in the SAME folder
================================================================

  desi-high-school.html         Main school website
  dhs-admissions.html           Admissions information site
  dhs-application-portal.html   Student admission application form
  dhs-student-portal.html       Student learning portal
  dhs-teacher-portal.html       Teacher portal
  dhs-admin-portal.html         Admin / principal portal
  dhs-credentials.js            Shared credential engine (required)
  dhs-styles.css                Shared stylesheet
  dhs-scripts.js                Shared scripts


================================================================
  HOW CREDENTIALS WORK
================================================================

  - Credentials are stored in the browser's localStorage.
  - They persist on the same browser and computer across sessions.
  - When the admin resets or changes a password, it takes effect
    on the very next login attempt by that user.
  - Credentials are NOT shared between different browsers or
    devices unless you use a shared computer.
  - To reset ALL credentials back to defaults, the admin can
    call DHS.resetToDefaults() in the browser console.


================================================================
  1. ADMIN CREDENTIALS
================================================================

  Portal:   dhs-admin-portal.html
  Access:   Full access -- students, teachers, results,
            notices, resources, credential management

  USERNAME    PASSWORD
  ---------   ----------
  principal   DHS@2026

  IMPORTANT: Change this password immediately after first login.
  Go to: Admin Portal -> Credentials -> Admin Account


================================================================
  2. ADMISSION TEAM CREDENTIALS
================================================================

  Portal:   dhs-application-portal.html (Team Login button)
  Access:   View, edit and manage student admission applications
            Export applications as CSV
            Update application status (Pending / Under Review /
            Accepted / Rejected)

  NOTE: The admin (principal) can also log in to the admission
  team dashboard using the admin credentials above.

  ID          PASSWORD       NAME                SUBJECT      PHONE
  ----------  -----------    ------------------  -----------  ---------------
  principal   DHS@2026       Principal           Admin        +975 17 679 951
  TCH-007     Teacher@007    Phub Gyeltshen      Physics      +975 17 502 928
  TCH-008     Teacher@008    Migmar Gyeltshen    Chemistry    +975 17 645 194
  TCH-009     Teacher@009    Thinley Dhendup     History      +975 17 761 776
  TCH-010     Teacher@010    Tashi Tenzin        Mathematics  +975 17 585 571
  TCH-001     Teacher@001    Karma Wangda*       Accountancy  +975 77 697 949

  * Karma Wangda (TCH-001) is the Commerce Admission Coordinator.
    He can log in to view and manage commerce stream applications.


================================================================
  3. TEACHER CREDENTIALS
================================================================

  Portal:   dhs-teacher-portal.html
  Access:   Upload results, share resources, manage assignments,
            view student submissions, grade assignments

  ID          PASSWORD       NAME                    SUBJECT              CLASSES          DEPT
  ----------  -----------    ----------------------  -------------------  ---------------  ----------
  TCH-001     Teacher@001    Mr. Karma Wangdi        Accountancy          XII A, XI B      Commerce
  TCH-002     Teacher@002    Ms. Tshering Choden     Business Studies     XII A, XI A      Commerce
  TCH-003     Teacher@003    Mr. Sonam Tobgay        Economics            XII B, XI B      Commerce
  TCH-004     Teacher@004    Ms. Dechen Wangmo       English              XII A, XII B     English
  TCH-005     Teacher@005    Mr. Phuntsho Dorji      Mathematics          XII A, X A       Commerce
  TCH-006     Teacher@006    Mr. Rinzin Namgay       Biology              XII B, XI B      Science
  TCH-007     Teacher@007    Phub Gyeltshen          Physics              XII Sci, XI Sci  Science
  TCH-008     Teacher@008    Migmar Gyeltshen        Chemistry            XII Sci, XI Sci  Science
  TCH-009     Teacher@009    Thinley Dhendup         History              XII C, XI C, X   Arts
  TCH-010     Teacher@010    Tashi Tenzin            Mathematics          VIII A, IX A     Lower
  TCH-011     Teacher@011    Dzongkha Teacher        Dzongkha             All Classes      Dzongkha

  Teacher portal login format:
    - Login with: Teacher ID (e.g. TCH-001) and Password
    - Go to: dhs-teacher-portal.html

  Which teachers are in the Admission Team:
    TCH-001  Karma Wangda     -- Commerce Admission Coordinator
    TCH-007  Phub Gyeltshen   -- Science Admission Coordinator
    TCH-008  Migmar Gyeltshen -- Science Admission Coordinator
    TCH-009  Thinley Dhendup  -- Arts & Class X Coordinator
    TCH-010  Tashi Tenzin     -- Class VIII & IX Coordinator


================================================================
  4. STUDENT CREDENTIALS
================================================================

  Portal:   dhs-student-portal.html
  Access:   View results (read-only), download resources,
            submit assignments, view notices, view profile

  Student Login format:
    - Login with: Student ID (e.g. DHS-2024-0101) and Password

  --- Class IX General ---
  STUDENT ID        PASSWORD       NAME               ROLL  SECTION  DISTRICT
  ----------------  -----------    -----------------  ----  -------  ----------
  DHS-2024-0701     Student@701    Pema Yangchen      1     A        Paro

  --- Class VIII General ---
  STUDENT ID        PASSWORD       NAME               ROLL  SECTION  DISTRICT
  ----------------  -----------    -----------------  ----  -------  ----------
  DHS-2024-0801     Student@801    Tshering Dorji     1     A        Wangdue

  --- Class X General ---
  STUDENT ID        PASSWORD       NAME               ROLL  SECTION  DISTRICT
  ----------------  -----------    -----------------  ----  -------  ----------
  DHS-2024-0601     Student@601    Ugyen Wangchuk     1     A        Thimphu

  --- Class XI Commerce ---
  STUDENT ID        PASSWORD       NAME               ROLL  SECTION  DISTRICT
  ----------------  -----------    -----------------  ----  -------  ----------
  DHS-2024-0301     Student@301    Tashi Dema         1     B        Thimphu
  DHS-2024-0302     Student@302    Namgay Dorji       2     B        Paro
  DHS-2024-0303     Student@303    Sonam Choden       3     B        Thimphu

  --- Class XII Arts ---
  STUDENT ID        PASSWORD       NAME               ROLL  SECTION  DISTRICT
  ----------------  -----------    -----------------  ----  -------  ----------
  DHS-2024-0501     Student@501    Karma Tshering     1     C        Bumthang

  --- Class XII Commerce ---
  STUDENT ID        PASSWORD       NAME               ROLL  SECTION  DISTRICT
  ----------------  -----------    -----------------  ----  -------  ----------
  DHS-2024-0101     Student@101    Dorji Wangchuk     1     A        Thimphu
  DHS-2024-0102     Student@102    Karma Yangzom      2     A        Paro
  DHS-2024-0142     Student@142    Pema Lhamo         14    A        Thimphu
  DHS-2024-0143     Student@143    Tenzin Norbu       15    A        Bumthang
  DHS-2024-0156     Student@156    Sonam Peldon       22    A        Wangdue
  DHS-2024-0201     Student@201    Dechen Zangmo      28    A        Thimphu

  --- Class XII Science ---
  STUDENT ID        PASSWORD       NAME               ROLL  SECTION  DISTRICT
  ----------------  -----------    -----------------  ----  -------  ----------
  DHS-2024-0401     Student@401    Rinchen Wangmo     1     B        Thimphu


================================================================
  5. STUDENT ADMISSION APPLICATION PORTAL
================================================================

  Portal:   dhs-application-portal.html
  Access:   PUBLIC -- any student can fill and submit an
            application. No login required to apply.

  How it works:
    1. Student opens dhs-application-portal.html
    2. Fills in personal info, academic details, uploads
       their certificate (PDF/JPG/PNG, max 5MB)
    3. Ticks the declaration checkbox and clicks Submit
    4. Receives a unique Application ID (e.g. APP-M3X9KQ)
    5. Application is stored locally in the browser

  Admission Team reviews via:
    - Click "Admission Team Login" on the portal
    - Login with admin or admission team credentials (Section 2)
    - Dashboard shows: All / Pending / Under Review / Accepted / Rejected
    - Each application can be Viewed (read + download certificate),
      Edited (update any field + notes), or Deleted
    - Export all applications as CSV for Excel/Sheets

  Application Statuses:
    Pending        -- Newly submitted, not yet reviewed
    Under Review   -- Admission team is evaluating
    Accepted       -- Student has been offered admission
    Rejected       -- Application was unsuccessful


================================================================
  6. CHANGING PASSWORDS (Admin)
================================================================

  HOW TO RESET A STUDENT PASSWORD:
    1. Login to dhs-admin-portal.html as principal
    2. Go to: Credentials (sidebar) -> Students tab
    3. Find the student, click "Reset PW"
    4. Enter the new password (min 6 characters)
    5. Inform the student of their new password

  HOW TO RESET A TEACHER PASSWORD:
    1. Login to dhs-admin-portal.html as principal
    2. Go to: Credentials (sidebar) -> Teachers tab
    3. Find the teacher, click "Reset PW"
    4. Enter the new password (min 6 characters)

  HOW TO CHANGE THE ADMIN PASSWORD:
    1. Login to dhs-admin-portal.html as principal
    2. Go to: Credentials (sidebar) -> Admin Account tab
    3. Enter new username and/or password
    4. Click "Update Admin Credentials"

  HOW TO ADD A NEW STUDENT ACCOUNT:
    1. Login to dhs-admin-portal.html
    2. Go to: Credentials -> Students tab -> click "+ New"
    3. Fill in Student ID, Name, Password, Class, Stream, etc.
    4. Click "Add Student Account"

  HOW TO ADD A NEW TEACHER ACCOUNT:
    1. Login to dhs-admin-portal.html
    2. Go to: Credentials -> Teachers tab -> click "+ New"
    3. Fill in Teacher ID, Name, Password, Subject, Department
    4. Click "Add Teacher Account"

  HOW TO DISABLE AN ACCOUNT:
    1. Login to dhs-admin-portal.html
    2. Go to: Credentials -> Students or Teachers tab
    3. Click "Disable" next to the account
    4. The user will see "Account deactivated" on next login
    5. Click "Enable" to restore access


================================================================
  7. PASSWORD FORMAT GUIDE
================================================================

  Default password formats (easy to remember and reset):

  ADMIN:
    principal / DHS@2026

  STUDENTS:
    Pattern: Student@[last 3 digits of Student ID]
    Example: DHS-2024-0142 -> Student@142

  TEACHERS:
    Pattern: Teacher@[teacher number with leading zeros]
    Example: TCH-001 -> Teacher@001
             TCH-011 -> Teacher@011


================================================================
  8. PORTAL ACCESS SUMMARY
================================================================

  PORTAL                        WHO CAN ACCESS
  ----------------------------  ------------------------------------------
  Main Website                  Everyone (public)
  Admissions Info Page          Everyone (public)
  Application Form              Everyone (public -- students apply here)
  Admission Team Dashboard      Admin + 5 admission team teachers only
  Student Portal                Students (with Student ID + password)
  Teacher Portal                Teachers (with Teacher ID + password)
  Admin Portal                  Admin only (principal + DHS@2026)

  ACCESS LEVEL RESTRICTIONS:
  - Students:  Read-only. Cannot edit or delete results, resources,
               or assignments. Can only upload (submit) assignments.
  - Teachers:  Can upload results, share resources, create
               assignments, grade submissions. Cannot edit students.
  - Admin:     Full access to all data, credentials, notices,
               resources, submissions and settings.
  - Adm. Team: Can only read and edit admission applications.
               Cannot access student/teacher portal data.


================================================================
  9. SCHOOL CONTACTS
================================================================

  Principal:          +975 17 679 951
  Vice Principal:     1755 7151
  Head of Dept.:      1750 2928

  Admission Team:
    Science:          Phub Gyeltshen    -- 17 502 928
    Science:          Migmar Gyeltshen  -- 17 645 194
    Commerce:         Karma Wangda      -- 77 697 949
    Arts & Class X:   Thinley Dhendup   -- 17 761 776
    Class VIII & IX:  Tashi Tenzin      -- 17 585 571

  Location: Babesa (CJMV+2P9), Thimphu, Bhutan
  Affiliated: BCSEA | Ministry of Education & Skills Development
              Royal Government of Bhutan


====================================================================
  END OF CREDENTIALS FILE
  Keep this document SECURE. Do not share publicly.
  Desi High School -- Babesa, Thimphu -- Academic Year 2026
====================================================================
