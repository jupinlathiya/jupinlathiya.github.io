import {
  BiLogoNetlify,
  BiLogoPostgresql,
  BiLogoTypescript,
} from "react-icons/bi";
import { CgVercel } from "react-icons/cg";
import { DiGithubAlt, DiMongodb } from "react-icons/di";
import { FaDocker, FaSync } from "react-icons/fa";
import {
  FaAws,
  FaCss3Alt,
  FaDigitalOcean,
  FaGitAlt,
  FaGitlab,
  FaHtml5,
  FaNodeJs,
  FaPython,
  FaReact,
  FaVuejs,
} from "react-icons/fa6";
import { IoLogoJavascript } from "react-icons/io";
import { IoLogoFirebase } from "react-icons/io5";
import {
  SiAntdesign,
  SiExpress,
  SiFlask,
  SiJest,
  SiNuxtdotjs,
  SiPassport,
  SiPostman,
  SiPythonanywhere,
  SiSequelize,
  SiTailwindcss,
  SiTensorflow,
  SiRedux,
  SiAuth0,
  SiMysql,
  SiOracle,
  SiOpslevel,
  SiCircleci,
  SiSpinnaker,
  SiDatadog,
  SiBitbucket,
  SiCyberdefenders,
  SiFigma,
  SiNestjs,
  SiNextdotjs,
  SiGoogleanalytics,
} from "react-icons/si";

import html1 from "../../../public/html1.jpg";
import css1 from "../../../public/css1.png";
import js1 from "../../../public/javascripat.jpg";
import ty1 from "../../../public/type.png";
import py from "../../../public/py.png";
import react1 from "../../../public/react.png";
import vue1 from "../../../public/vue.jpg";
import node from "../../../public/node.png";
import git1 from "../../../public/git.JPG";
import ex from "../../../public/ex.png";
import flask from "../../../public/flask.png";
import tailwind from "../../../public/talwin.png";
import nuxt from "../../../public/nuxt.png";
import jest from "../../../public/jest.JPG";
import tensorflow from "../../../public/tens.png";
import ant from "../../../public/ant.jpg";
import github from "../../../public/github.jpg";
import gitlab from "../../../public/gitlab.png";
import netlify from "../../../public/net.png";
import vercel from "../../../public/versal.png";
import firebase from "../../../public/fier.JPG";
import postman from "../../../public/post.jpg";
import digitalOcean from "../../../public/digi.png";
import aws from "../../../public/aws.jpg";
import pythonAnywhere from "../../../public/pyt.png";
import mongo from "../../../public/mongo.JPG";
import sql from "../../../public/sql.png";
import sqli from "../../../public/sqli.png";
import pass from "../../../public/pass.jpg";
import doc from "../../../public/doc.jpg";
import redux from "../../../public/redux.png";
import auth from "../../../public/auth.JPG";
import mysql from "../../../public/mysql.png";
import oracle from "../../../public/orcal.JPG";
import ops from "../../../public/ops.JPG";
import ci from "../../../public/ci.JPG";
import spin from "../../../public/spin.JPG";
import synk from "../../../public/synk.JPG";
import dog from "../../../public/dog.JPG";
import big from "../../../public/big.JPG";
import cyber from "../../../public/cyber.JPG";
import figma from "../../../public/figma.png";
import nest from "../../../public/nest.png";
import next from "../../../public/next.png";
import gog from "../../../public/gog.JPG";

function Skills() {
  return (
    <section id="skills" className="mx-4 lg:mx-20">
      {/* =========== SKILLS TITLE =========== */}
      <h4 className="text-4xl font-bold text-center mt-20 text-slate-900 dark:text-white">
        Technologies I Use.
      </h4>
      {/* =========== LIST OF SKILLS =========== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 mt-8">
        <span className="inline-flex items-center justify-between gap-x-2 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <FaHtml5 className="text-2xl" /> HTML
          <img src={html1} className="w-18 h-12 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <FaCss3Alt className="text-2xl" /> CSS
          <img src={css1} className="w-12 h-10 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <IoLogoJavascript className="text-2xl" /> JavaScript
          <img src={js1} className="w-12 h-10 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <BiLogoTypescript className="text-2xl" /> TypeScript
          <img src={ty1} className="w-12 h-10 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <FaPython className="text-2xl" /> Python
          <img src={py} className="w-12 h-10 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <FaReact className="text-2xl" /> React
          <img src={react1} className="w-12 h-10 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <SiExpress className="text-2xl" /> Express
          <img src={ex} className="w-12 h-10 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <FaNodeJs className="text-2xl" /> NodeJS
          <img src={node} className="w-12 h-10 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <SiFlask className="text-2xl" /> Flask
          <img src={flask} className="w-12 h-10 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <SiTailwindcss className="text-2xl" /> Tailwind
          <img src={tailwind} className="w-12 h-10 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <FaVuejs className="text-2xl" /> VueJS
          <img src={vue1} className="w-12 h-10 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <SiNuxtdotjs className="text-2xl" /> NuxtJS
          <img src={nuxt} className="w-12 h-10 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <SiJest className="text-2xl" /> Jest
          <img src={jest} className="w-12 h-10 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <SiTensorflow className="text-2xl" /> Tensorflow
          <img src={tensorflow} className="w-12 h-10 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <SiAntdesign className="text-2xl" /> Ant Design Vue
          <img src={ant} className="w-12 h-10 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <FaGitAlt className="text-2xl" /> Git
          <img src={git1} className="w-12 h-10 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <DiGithubAlt className="text-2xl" /> Github
          <img src={github} className="w-14 h-10 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <FaGitlab className="text-2xl" /> Gitlab
          <img src={gitlab} className="w-12 h-10 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <BiLogoNetlify className="text-2xl" /> Netlify
          <img src={netlify} className="w-12 h-10 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <CgVercel className="text-2xl" /> Vercel
          <img src={vercel} className="w-12 h-10 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <IoLogoFirebase className="text-2xl" /> Firebase
          <img src={firebase} className="w-12 h-10 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <SiPostman className="text-2xl" /> Postman
          <img src={postman} className="w-12 h-10 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <FaDigitalOcean className="text-2xl" /> Digital Ocean
          <img src={digitalOcean} className="w-12 h-10 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <FaAws className="text-2xl" /> AWS EC2
          <img src={aws} className="w-12 h-10 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <SiPythonanywhere className="text-2xl" /> PythonAnywhere
          <img src={pythonAnywhere} className="w-12 h-10 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <DiMongodb className="text-2xl" /> MongoDB
          <img src={mongo} className="w-12 h-10 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <BiLogoPostgresql className="text-2xl" /> PostgreSQL
          <img src={sql} className="w-12 h-10 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <SiSequelize className="text-2xl" /> Sequelize
          <img src={sqli} className="w-12 h-10 rounded-xl" />
        </span>
        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <SiPassport className="text-2xl" /> PassportJS
          <img src={pass} className="w-12 h-10 rounded-xl" />
        </span>

        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <FaDocker className="text-2xl" /> Docker
          <img src={doc} className="w-12 h-10 rounded-xl" />
        </span>

        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <SiRedux className="text-2xl" /> Redux
          <img src={redux} className="w-12 h-10 rounded-xl" />
        </span>

        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <SiAuth0 className="text-2xl" /> Auth 0
          <img src={auth} className="w-12 h-10 rounded-xl" />
        </span>

        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <SiMysql className="text-2xl" /> MY SQl
          <img src={mysql} className="w-12 h-10 rounded-xl" />
        </span>

        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <SiOracle className="text-2xl" /> Oracle
          <img src={oracle} className="w-12 h-10 rounded-xl" />
        </span>

        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <SiOpslevel className="text-2xl" /> OpsLevel
          <img src={ops} className="w-12 h-10 rounded-xl" />
        </span>

        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <SiCircleci className="text-2xl" /> CircleCi
          <img src={ci} className="w-12 h-10 rounded-xl" />
        </span>

        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <SiSpinnaker className="text-2xl" /> Spinnaker
          <img src={spin} className="w-12 h-10 rounded-xl" />
        </span>

        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <FaSync className="text-2xl" /> Synk
          <img src={synk} className="w-12 h-10 rounded-xl" />
        </span>

        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <SiDatadog className="text-2xl" /> Datadog
          <img src={dog} className="w-12 h-10 rounded-xl" />
        </span>

        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <SiBitbucket className="text-2xl" /> Bitbucket
          <img src={big} className="w-12 h-10 rounded-xl" />
        </span>

        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <SiCyberdefenders className="text-2xl" /> Cyber Security
          <img src={cyber} className="w-12 h-10 rounded-xl" />
        </span>

        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <SiFigma className="text-2xl" /> Figma
          <img src={figma} className="w-12 h-10 rounded-xl" />
        </span>

        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <SiNestjs className="text-2xl" /> Nest
          <img src={nest} className="w-12 h-10 rounded-xl" />
        </span>

        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <SiNextdotjs className="text-2xl" /> Next
          <img src={next} className="w-12 h-10 rounded-xl" />
        </span>

        <span className="inline-flex items-center justify-between gap-x-1.5 py-4 px-3 hover:-translate-y-1.5 transition-translate duration-500 rounded-xl font-medium bg-blue-100 text-blue-800 dark:bg-blue-800/30 dark:text-blue-500">
          <SiGoogleanalytics className="text-2xl" />
          Googleanalytics
          <img src={gog} className="w-12 h-10 rounded-xl" />
        </span>
      </div>
    </section>
  );
}

export default Skills;
