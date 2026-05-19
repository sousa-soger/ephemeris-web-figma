Create a complete UI/UX design concept for a music band management portal called “Ephemeris”.

PROJECT NAME
Ephemeris

LOGO
Use the symbol “φ” as the main logo mark.
The symbol represents phi, the golden ratio, harmony, proportion, balance, rhythm, structure, and musical order.
The logo should look refined, typographic, minimal, and premium.
Do not make it look childish or overly decorative.

PRODUCT PURPOSE
Ephemeris is a music band portal for managing band operations, attendance, music PDFs, members, instruments, inventory, assets, consumables, assignments, and inspection checklists.

The system will have:
Laravel web portal and backend
Flutter mobile app for iOS and Android

DESIGN DIRECTION
Use the same general design language as a modern developer dashboard.

The UI should feel:
Professional
Minimal
Elegant
Organized
Premium
Operational
Calm
Archive focused
Music workspace focused

The interface should feel like a serious band management system, not a casual music streaming app.

Use:
Clean sidebar navigation
Rounded cards
Subtle glass surfaces
Soft shadows
Thin borders
Compact tables
Status badges
File manager layouts
Dashboard widgets
Upload areas
Modal dialogs
Search and filters
Smooth hover states
Gentle fade in and slide up motion
Clear empty states
Reusable components

VISUAL STYLE
Main identity should be black and white.

Use mostly:
Black
White
Off white
Gray
Charcoal
Soft transparent overlays

Avoid colorful UI as the main identity.
Do not use strong gradients.
Do not use decorative bright colors.

Functional colors are allowed only for system states:
Success: subtle green glass tint
Error / Fail: subtle red glass tint
Warning / Alert: subtle amber glass tint
Cancel / Stop: subtle red or neutral gray glass tint
Info / Running: subtle blue gray glass tint

Functional colors must be:
Muted
Low saturation
Used sparingly
Contained inside glass surfaces, badges, alerts, chips, toasts, progress states, and destructive confirmation modals

Do not make the overall UI colorful.

LIGHT MODE
Use:
Warm off white or very light gray page background
White cards
Soft gray card borders
Near black primary text
Medium gray muted text
Black primary buttons with white text
White secondary buttons with black text and gray border
Very subtle shadows
Pale tinted glass backgrounds for status indicators

DARK MODE
Use:
Almost black background
Charcoal black cards
Subtle gray borders
Near white primary text
Soft gray muted text
White primary buttons with black text
Charcoal secondary buttons with white text and gray border
Deep but subtle shadows
Dark translucent tinted glass backgrounds for status indicators

METALLIC GLASS DETAIL
Add a subtle metallic glass texture where appropriate.

Use it on:
Hero cards
Dashboard summary cards
Modal surfaces
Folder cards
PDF reader toolbar
Inventory detail panels
Asset inspection cards

The texture should feel like frosted glass over brushed metal.
Use faint gradients, gentle highlights, thin borders, and soft reflections.
Do not make it shiny, futuristic, chrome heavy, or distracting.

TYPOGRAPHY
Use a modern sans serif typeface.
Use clear hierarchy.
Use large clean headings.
Use readable body text.
Use compact metadata labels.
Use small uppercase labels for table metadata if suitable.
Use the φ logo as a refined typographic symbol.

LAYOUT SYSTEM
Use consistent spacing.
Use a 12 column desktop grid.
Use responsive layouts for tablet and mobile.
Use left sidebar navigation on desktop.
Use compact drawer or bottom navigation on mobile.
Use clean content sections.
Avoid clutter.
Make tables readable and actions easy to find.

NAVIGATION
Desktop sidebar items:
Dashboard
Attendance
Members
Music PDFs
Downloads
Workspace
Instruments
Inventory
Assets
Inspections
Settings

Mobile navigation:
Dashboard
Attendance
Music PDFs
Inventory
More

TOP BAR
Include:
Search
Current organization / band selector
Quick upload button
Notifications
Mode toggle
User profile

CORE MODULES
The product must include these core modules:

1. Dashboard
2. Attendance
3. Members
4. Music PDFs
5. Folder Grouping
6. Multi Download with Parts Filter
7. Local Workspace for Music PDFs
8. PDF Reader
9. Instruments List
10. Inventory
11. Assets
12. Inspection Checklist
13. Assignment History
14. Settings

IMPORTANT DATA MODEL CONCEPT
Design the system with these relationships:

Members are people.
Instrument types are what members can play.
Assets are physical items owned by the band.
Inventory includes consumables, accessories, and stock items.
Assignments connect members to physical assets.
Attendance connects sessions to members.
Music PDF part preferences connect members to music parts.

Example:
A member can play trombone, trumpet, cello, clarinet, saxophone, or percussion.
A member can be assigned a physical trombone, music stand, uniform set, folder, or accessory.
A physical asset can have condition, status, assignment history, inspection history, and repair history.
Attendance should automatically pull active members from the members list.

SCREENS TO DESIGN

1. LANDING / WELCOME SCREEN
Create a clean welcome screen.

Include:
φ logo
Ephemeris name
Short tagline
Login button
Register / Join organization button
Preview of dashboard UI
Light and dark mode visual preview

Tagline:
“A structured workspace for band attendance, music sheets, instruments, and inventory.”

Visual mood:
Premium monochrome
Elegant
Music archive inspired
Minimal

2. DASHBOARD
Create a dashboard overview screen.

Include summary cards:
Today’s Attendance
Active Members
Music PDF Folders
Pending Downloads
Assigned Instruments
Inventory Items
Low Stock Items
Pending Inspections
Upcoming Rehearsal
Recent Activity

Include:
Attendance chart
Recent music PDFs
Low stock alert panel
Pending repair panel
Recently assigned assets
Upcoming session card

Cards should use subtle metallic glass surfaces.

3. MEMBERS LIST PAGE
Create a members management screen.

Include:
Search bar
Section filter
Instrument filter
Status filter
Add member button
Table view
Card view toggle

Member table columns:
Member Name
Section
Primary Instrument
Secondary Instruments
Role
Phone
Email
Status
Attendance Rate
Assigned Assets
Actions

Sections:
Brass
Woodwind
Strings
Percussion
Vocal
Sound Crew
Lighting Crew
Administration

Status examples:
Active
Inactive
Guest
Alumni

Use neutral badges for normal statuses.

4. MEMBER DETAIL PAGE
Create a detailed member profile screen.

Include:
Member profile header
Name
Photo placeholder
Section
Role
Status
Contact details
Primary instrument
Secondary instruments
Other playable instruments
PDF part preferences
Assigned assets
Borrowed inventory
Attendance history
Inspection responsibility history
Notes

Assigned assets panel example:
Trombone 001
Music Stand 014
Uniform Set 022
Folder 006

Attendance history should show:
Session date
Event name
Attendance status
Remarks

Use tabs:
Overview
Attendance
Assigned Assets
Music Parts
Notes

5. ATTENDANCE PAGE
Create an attendance management screen.

Attendance should pull members from the Members List.

Include:
Create attendance session button
Date selector
Event / rehearsal selector
Section filter
Instrument filter
Search member
Bulk mark present
Member attendance table
Attendance summary

Attendance statuses:
Present
Late
Absent
Excused

Use subtle functional glass colors:
Present: subtle success
Late: subtle warning
Absent: subtle error
Excused: neutral gray

Attendance table columns:
Member Name
Section
Primary Instrument
Status
Time Marked
Remarks
Actions

Include:
Attendance percentage summary
Absent members list
Export attendance button
Mobile friendly check in layout

6. MUSIC PDFS PAGE
Create a music PDF management screen.

Use a file manager layout.

Include:
Folder grouping
Breadcrumb navigation
Search
Upload PDF button
Create folder button
PDF list view
PDF grid view
Part tags
File metadata
Download action
Preview action
Move to folder action

Example folders:
Brass
Woodwind
Percussion
Strings
Full Score
Rehearsal Setlist
Concert Pieces
Marching Band
Archive

PDF metadata:
Title
Composer / Arranger
Folder
Part
Uploaded Date
File Size
Version
Tags

Use folder cards that feel like clean archive cards with subtle metallic glass texture.

7. MULTI DOWNLOAD PAGE
Create a multi download workflow.

The user should be able to:
Select one or more folders
Filter by instrument parts
Select multiple PDFs
Download selected files
Download by section
Download by member part preference

Include part filters:
All Parts
Full Score
Trumpet
Trombone
French Horn
Clarinet
Flute
Alto Saxophone
Tenor Saxophone
Baritone Saxophone
Cello
Percussion
Drumline
Piano
Vocal

Show:
Selected folders
Selected parts
Selected files count
Estimated download size
Download queue
Progress state
Cancel download button
Success toast
Error toast

Use subtle functional colors only for progress, success, warning, and error.

8. LOCAL WORKSPACE PAGE
Create a local workspace screen for saved or offline music PDFs.

Include:
Pinned sheets
Recently opened PDFs
Offline available PDFs
Local folders
Sync status
Storage usage
Quick open
Remove from workspace
Last synced time

The page should feel like a focused rehearsal workspace.
It should be distraction free and optimized for quick access.

9. PDF READER SCREEN
Create a PDF reader interface for music sheets.

Include:
Large PDF viewing area
Page navigation
Zoom controls
Fit to width
Fit to page
Part label
Folder breadcrumb
Quick switch between parts
Download button
Save offline button
Annotation placeholder
Fullscreen mode
Dark rehearsal mode

Use a subtle metallic glass toolbar.
Keep it clean and performance focused.
Avoid clutter.

10. INSTRUMENTS LIST PAGE
Create an instruments list page for actual instruments owned by the organization.

This is for physical instruments, not just instrument types.

Include:
Search
Category filter
Condition filter
Assigned member filter
Status filter
Add instrument button
Table view
Card view

Instrument table columns:
Asset Tag
Instrument Name
Instrument Type
Category
Brand
Model
Serial Number
Assigned Member
Condition
Status
Location
Last Serviced Date
Actions

Categories:
Woodwind
Brass
Percussion
Strings
Keyboard
Sound
Lighting
Accessory

Status examples:
Available
Assigned
In Repair
Retired
Lost
Pending Inspection

Use subtle status badges.

11. ASSET DETAIL PAGE
Create a detailed asset page.

Include:
Asset name
Asset tag
Category
Type
Brand
Model
Serial number
Current assigned member
Assignment date
Expected return date
Condition
Status
Location
Last checked date
Last checked by
Remarks

Tabs:
Overview
Assignment History
Inspection History
Repair History
Documents
Notes

Assignment history table:
Assigned To
Assigned Date
Returned Date
Condition Out
Condition In
Remarks
PIC

Repair history table:
Date
Issue
Repair Status
Repair PIC
Cost
Vendor
Remarks

12. INVENTORY PAGE
Create inventory management for consumables, accessories, and stock items.

This includes things like:
Clarinet reeds
Saxophone reeds
Valve oil
Slide grease
Cork grease
Cleaning cloths
Swabs
Drum sticks
Mallets
Music stands
Folders
Cases
Uniforms
Mouthpieces
Cables
Batteries
Microphones
Lighting accessories

Include:
Inventory summary cards
Low stock section
Search
Category filter
Location filter
Add item button
Import / export button
Table view
Card view

Inventory table columns:
Item Name
Category
Instrument Family
Quantity
Unit
Minimum Stock
Location
Assigned To
Last Updated
Status
Notes
Actions

Stock status:
In Stock
Low Stock
Out of Stock
Reserved

Use warning glass styling for low stock.
Use error glass styling for out of stock.

13. STOCK MOVEMENT PAGE
Create a stock movement screen.

Include:
Stock In
Stock Out
Adjustment
Used By
Used For Event / Rehearsal
Quantity
Balance
PIC
Date
Remarks

This should work for consumables like reeds, valve oil, slide grease, and cleaning supplies.

14. INSPECTION CHECKLIST PAGE
Create an inspection checklist system based on asset categories.

The design should support fixed core fields and customizable checklist templates.

Inspection template categories:
Woodwind checklist
Brass checklist
Percussion checklist
Accessories checklist
Sound & Light checklist
Custom checklist

Use grouped checklist sections similar to an inventory inspection sheet.

Checklist group examples:
Instrument Information
General Instrument Condition Check
Key Components Check
Valve / Slide Check
Mouthpiece / Headjoint Check
Reed Condition
Accessory Checks
Check Report
Check PIC
Professional Repair / Check

Woodwind checklist examples:
Body condition
Keys condition
Pads condition
Pads leaking
Springs condition
Cork condition
Mouthpiece condition
Ligature condition
Reed condition
Neck strap
Swab
Case condition
Needs repair

Brass checklist examples:
Body condition
Bell condition
Valve condition
Slide condition
Water key condition
Mouthpiece condition
Valve oil available
Slide grease available
Air leak
Case condition
Needs repair

Percussion checklist examples:
All parts present
Heads / skins condition
Tuning condition
Stand condition
Mallets / sticks condition
Hardware condition
Case condition
Needs repair

Sound & Light checklist examples:
Cable condition
Power condition
Microphone condition
Speaker condition
Mixer condition
Lighting fixture condition
Stand condition
Battery condition
Needs repair

Inspection form UI should include:
Asset selector
Template selector
Grouped checklist accordion
Pass / Fail / N/A options
Remarks field
Photo upload placeholder
Assigned PIC
Date checked
Professional repair required toggle
Submit inspection button

Use functional colors subtly:
Pass: subtle success
Fail: subtle error
Warning: subtle amber
N/A: neutral gray

15. CUSTOM FIELD MANAGER
Create a screen that allows the organization to add custom fields.

Custom fields can apply to:
Members
Instruments
Assets
Inventory
Inspections

Field types:
Text
Number
Date
Dropdown
Multi select
Checkbox
Long note
File upload

Show:
Field name
Applies to
Field type
Required toggle
Visible in table toggle
Order
Actions

Important:
The product should not feel like a fully random spreadsheet.
It should feel like a structured system with customizable fields on top.

16. TEMPLATE MANAGER
Create an inspection template manager.

Include:
Template list
Create template
Duplicate template
Edit template
Add section
Add checklist item
Required item toggle
Pass / fail options
Applies to category
Preview template

Templates:
Woodwind
Brass
Percussion
Accessories
Sound & Light
Custom

17. SETTINGS PAGE
Create settings for:
Organization profile
Member roles
Instrument types
Asset categories
Inventory categories
Attendance settings
Storage settings
PDF settings
Custom fields
Inspection templates
Light / dark mode
Local workspace settings

Include appearance toggle with light and dark preview.

18. MOBILE APP SCREENS
Create mobile versions for key workflows:
Dashboard
Attendance marking
Music PDF browser
PDF reader
Local workspace
Inventory item detail
Asset assignment
Inspection checklist

Mobile should be optimized for:
Fast attendance marking
Quick PDF opening
Offline workspace
Simple inventory checking
Inspection checklist completion

COMPONENTS TO DESIGN
Create a reusable component system including:

Sidebar navigation
Top bar
Mobile bottom navigation
Search input
Filter chips
Status badges
Folder cards
PDF file rows
PDF preview cards
Summary cards
Data tables
Member cards
Asset cards
Inventory item cards
Inspection checklist groups
Upload dropzone
Download queue
Progress bar
Mode toggle
Modal dialog
Toast notification
Alert banner
Confirmation dialog
Empty state
Error state
Success state
Warning state
Cancel / stop state
Assignment panel
Activity timeline
Tabs
Breadcrumbs
Pagination
Table column customization control

INTERACTION STYLE
Use:
Rounded corners around 14 to 18px
Soft shadows
Thin borders
Subtle border based depth
Smooth hover states
Gentle fade in motion
Gentle slide up motion
Glass hover highlights
Minimal loading states
Clear disabled states
Subtle pressed states

For destructive actions:
Use confirmation modal
Use subtle red glass surface
Keep action clear but not visually aggressive

For success actions:
Use subtle green glass toast
Keep it elegant and low saturation

For warnings:
Use amber glass alert
Use sparingly

COMMERCIAL SCALABILITY REQUIREMENT
Design the system as a scalable commercial SaaS style portal.

Do not design inventory as one simple spreadsheet only.
Instead, design it as:
Structured assets
Structured inventory
Custom fields
Custom inspection templates
Member assignments
Attendance integration
Repair history
Assignment history
Import / export

The system should support different kinds of bands and organizations:
Concert band
Marching band
School band
Church band
Orchestra
Ensemble
Music club

IMPORTANT UX RULES
Prioritize clarity over decoration.
Prioritize data organization.
Make bulk actions easy.
Make file management easy.
Make attendance fast.
Make PDF access fast.
Make inventory inspection structured.
Make member to asset assignment obvious.
Make light and dark mode consistent.
Keep the interface mostly monochrome.
Only use colors for functional feedback.
Use metallic glass texture subtly, not heavily.