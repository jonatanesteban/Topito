Set fso = CreateObject("Scripting.FileSystemObject")
Set shell = CreateObject("WScript.Shell")

currentDir = fso.GetParentFolderName(WScript.ScriptFullName)
htmlPath = currentDir & "\index.html"
urlPath = "file:///" & Replace(htmlPath, "\", "/")

chrome1 = "C:\Program Files\Google\Chrome\Application\chrome.exe"
chrome2 = "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"
edge1 = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
edge2 = "C:\Program Files\Microsoft\Edge\Application\msedge.exe"

If fso.FileExists(chrome1) Then
    shell.Run """" & chrome1 & """ --app=""" & urlPath & """", 1, False
ElseIf fso.FileExists(chrome2) Then
    shell.Run """" & chrome2 & """ --app=""" & urlPath & """", 1, False
ElseIf fso.FileExists(edge1) Then
    shell.Run """" & edge1 & """ --app=""" & urlPath & """", 1, False
ElseIf fso.FileExists(edge2) Then
    shell.Run """" & edge2 & """ --app=""" & urlPath & """", 1, False
Else
    shell.Run """" & htmlPath & """", 1, False
End If
