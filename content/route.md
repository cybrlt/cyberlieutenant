---
title: "The Route"
description: "A realistic path from zero to penetration tester: Linux, networking, Python, web hacking, eJPT, Active Directory and OSCP, with timelines and resources."
---

My realistic path from zero to penetration tester. No "hacker in 30 days", just stations, rough timelines and a clear "done when" for each one. It's paced for 8–12 hours a week alongside everything else in life, so the months are estimates, not deadlines.

## The rules

- **One station at a time.** Ignore what's further down the line until I get there.
- **Practice beats watching.** Every topic gets hands-on labs, not just videos.
- **Write it up.** Every machine I finish gets a post here.
- **Legal targets only.** Training platforms, intentionally vulnerable machines, my own lab.

## Station 0: Base camp (week 1)

Create accounts on TryHackMe, Hack The Box, PortSwigger Academy and OverTheWire. Install Kali Linux in a virtual machine and take a clean snapshot. Set up a notes system.

**Done when:** Kali boots, the snapshot exists, and the first post is published.

## Station 1: Foundations (months 1–2)

Linux, networking and enough Python to read and adapt scripts. Everything else is built on these.

- TryHackMe: Pre Security path
- OverTheWire Bandit, levels 0–20
- Linux Journey
- Professor Messer's free Network+ videos (OSI, TCP/UDP, ports, DNS, subnetting)
- Wireshark: capture real traffic and find a TCP handshake, a DNS query and an HTTP request
- *Automate the Boring Stuff with Python*, chapters 1–10, then a small port scanner of my own

**Done when:** I can explain a TCP handshake and a DNS lookup without notes, and Bandit level 20 is done.

## Station 2: Hacker basics (months 3–4)

The pentest workflow (recon → scanning → exploitation → privilege escalation) and the basics of web hacking.

- TryHackMe: Cyber Security 101 and Jr Penetration Tester paths
- PortSwigger Academy: all Apprentice labs
- Burp Suite and Nmap until they feel natural
- 10 easy machines on TryHackMe / Hack The Box, each with a writeup

**Done when:** I can root an easy machine with hints only.

## Station 3: eJPT (months 5–6)

Privilege escalation on Linux and Windows, pivoting basics, and the first certification.

- TryHackMe Linux and Windows PrivEsc rooms
- LinPEAS / WinPEAS, then the same checks by hand
- INE Penetration Testing Student course
- 10 more easy/medium machines

**Done when:** eJPT passed.

## Station 4: Active Directory + depth (months 7–10)

Most real internal networks run on Active Directory, and so does a big part of the OSCP exam.

- TryHackMe Active Directory rooms
- HTB Academy: Active Directory Enumeration & Attacks
- BloodHound, Impacket, NetExec, Kerberoasting
- A small home AD lab: one domain controller, one client
- PortSwigger Practitioner labs
- Medium machines, including at least five Windows/AD ones

**Done when:** I can go from a regular domain user to Domain Admin in my own lab without notes.

## Station 5: OSCP (months 11–15)

Long exam-style practice: methodology, stamina and report writing.

- OffSec PEN-200 course and labs
- Proving Grounds machines from the community OSCP practice lists
- A full 24-hour mock exam with a written report

**Done when:** OSCP+ passed.

## Later, not now

Cloud pentesting, AI security, reverse engineering, social engineering, advanced certifications. All interesting, all parked here until OSCP is done, so they don't pull me off the route.

## Weekly rhythm

- 2 sessions of learning (a module or room, with notes)
- 1 session of practice (labs or one machine; no walkthrough for the first hour)
- 1 hour on Sunday to write up the week

Stuck for 45 minutes? One hint, not the full walkthrough. Missed a week? No restart, just continue from the next unchecked item.

Progress shows up in the [missions](/posts/).
