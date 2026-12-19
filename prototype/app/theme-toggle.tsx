"use client";
import {useEffect,useState} from "react";
export default function ThemeToggle(){const [dark,D]=useState(false);useEffect(()=>{const saved=localStorage.getItem("arhiplus-theme");const v=saved==="dark";D(v);document.documentElement.dataset.theme=v?"dark":"light"},[]);const toggle=()=>{const v=!dark;D(v);document.documentElement.dataset.theme=v?"dark":"light";localStorage.setItem("arhiplus-theme",v?"dark":"light")};return <button type="button" className="soft" onClick={toggle} aria-label="Promijeni temu">{dark?"Svijetla tema":"Tamna tema"}</button>}
