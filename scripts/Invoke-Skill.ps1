<#
.SYNOPSIS
PowerShell runner for standalone skill repository sal-sales-to-cs-handoff-kickoff.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/sal-sales-to-cs-handoff-kickoff'
)

$ErrorActionPreference = 'Stop'
$SkillId = '364'
$SkillSlug = 'sal-sales-to-cs-handoff-kickoff'
$RepoUrl = 'https://github.com/vbc-official/sal-sales-to-cs-handoff-kickoff.git'

$RequiredInputs = @(
    @{ Field = 'Signed Order Form & SOW'; Detail = 'Purchased SKUs, seat/usage limits, SLA tier, and contracted deliverables.' },
    @{ Field = 'MEDDPICC & Discovery Notes'; Detail = 'Quantified pain, success metrics, key stakeholders, and political dynamics.' },
    @{ Field = 'Known Risks & Promises'; Detail = 'Any custom commitments, technical caveats, or pending feature expectations.' },
    @{ Field = 'Onboarding Playbook & Timeline'; Detail = 'Standard 30/60/90-day implementation milestones and customer prerequisites.' }
)
$Checklist = @(
    'Completed Sales-to-CS Handoff Packet in CRM (goals, metrics, risks, stakeholders).',
    '20-minute internal handoff sync notes and assigned implementation owner.',
    'Warm AE-to-CSM introduction email and pre-kickoff checklist.',
    '30/60/90-day Mutual Onboarding Plan confirmed on the kickoff call.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Seamless Sales-to-Customer-Success Handoff and Kickoff Calls'
            Category = 'Sales, CRM & Customer Success'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
