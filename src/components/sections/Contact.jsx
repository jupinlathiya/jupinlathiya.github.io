import user_info from "../../data/user_info.js";

import { FaSquareXTwitter, FaLinkedin } from "react-icons/fa6";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { MdEmail, MdOutlineAttachEmail } from "react-icons/md";
import { TfiAnnouncement } from "react-icons/tfi";

function Contact() {
  return (
    <section id="contact" className="mt-16 pt-12 px-6 lg:px-24">
      {/* =========== TITLE =========== */}
      <h4 className="text-5xl font-bold text-zinc-900 dark:text-zinc-100">
        Let&apos;s Reach Out:{" "}
        <span className="text-blue-800 dark:text-blue-500">
          Ways to Connect with Me
        </span>
      </h4>

      {/* =========== DESCCRIPTION =========== */}
      <p className="mt-8 leading-1 text-base text-zinc-1000 dark:text-zinc-300 font-dark">
        {/* {user_info.contact.description} */}
        Below are some details about my skills and experience:
      </p>

      <ol className="mt-2 leading-7 text-base text-zinc-600 dark:text-zinc-300 font-dark">
        <li>
          I am a skilled Full Stack Developer with 4+ years of experience in
          building web and native applications using various frameworks such as
          ReactJS, NodeJS, MongoDB, React Native, and many more.
        </li>
        <hr />
        <li>
          In terms of frontend development, I have a strong command over HTML,
          CSS, and JavaScript, along with several popular front-end frameworks
          like Angular and React. I am capable of designing responsive and
          interactive user interfaces that are optimized for different devices.
        </li>
        <hr />
        <li>
          On the backend side, I am proficient in programming languages like
          Node.js and NestJS, as well as several popular backend frameworks like
          Django and Express. I can handle server-side development, databases,
          APIs, and other backend technologies.
        </li>
        <hr />
        <br />
        <li>
          My primary focus is to develop and maintain web applications that are
          intuitive, user-friendly, and secure. I have a strong knowledge of
          frontend development, backend development and database design which
          enables me to develop scalable and robust web and native mobile
          applications that meets the client’s expectations.
        </li>
      </ol>
      <p className="mt-8 leading-7 text-base text-zinc-16 00 dark:text-zinc-300 font-dark">
        Why me?
      </p>

      <ol className="mt-2 leading-7 text-base text-zinc-600 dark:text-zinc-300 font-dark">
        <li>Designing and developing APIs using NodeJS and ExpressJS.</li>
        <li>
          Building interactive and responsive user interfaces using ReactJS and
          Redux.
        </li>
        <li>Developing and managing databases using MongoDB and Mongoose.</li>
        <li>
          Implementing authentication and authorization using JSON Web Tokens
          (JWT) and OAuth.
        </li>
        <li>
          Deploying applications to cloud platforms such as AWS and Heroku.
        </li>
        <li>
          Integrating third-party APIs and services into web applications.
        </li>
        <li>
          Writing clean, modular, and maintainable code using best practices and
          design patterns.
        </li>
        <li>
          Testing and debugging code to ensure high-quality and bug-free
          applications.
        </li>
        <li>
          Collaborating with other developers, designers, and stakeholders to
          achieve project goals.
        </li>
        <li>Developing hybrid mobile applications with React Native.</li>
        <li>Familiar with agile methodologies and much more.</li>
      </ol>

      <p className="mt-4 leading-7 text-base text-zinc-600 dark:text-zinc-300 font-dark">
        With my diverse skill set and strong problem-solving abilities, I am
        able to take on complex projects and deliver quality results on time. I
        am always looking to learn and stay up-to-date with the latest
        technologies to improve my skills and create better solutions.
      </p>

      {/* =========== LINKS =========== */}
      <div className="mt-12">
        {/* =========== FACEBOOK =========== */}
        {/* <a
          href={user_info.socials.facebook}
          className="flex gap-4 text-zinc-600 dark:text-zinc-300 hover:dark:text-zinc-300  hover:text-zinc-700 transition-all duration-300"
        >
          <FaFacebook className="self-center text-lg text-blue-800 dark:text-blue-500" />
          <span className="self-center">Follow on Facebook</span>
        </a> */}

        {/* =========== X =========== */}
        {/* <a
          href={user_info.socials.twitter}
          className="flex gap-4 text-zinc-600 dark:text-zinc-300 hover:dark:text-zinc-300 hover:text-zinc-700 transition-all duration-300 mt-4"
        >
          <FaSquareXTwitter className="self-center text-lg text-blue-800 dark:text-blue-500" />
          <span className="self-center">Follow on X</span>
        </a> */}

        {/* =========== INSTAGRAM =========== */}
        {/* <a
          href={user_info.socials.instagram}
          className="flex gap-4 text-zinc-600 dark:text-zinc-300 hover:dark:text-zinc-300 hover:text-zinc-700 transition-all duration-300 mt-4"
        >
          <FaInstagram className="self-center text-lg text-blue-800 dark:text-blue-500" />
          <span className="self-center">Follow on Instagram</span>
        </a> */}

        {/* =========== LINKEDIN =========== */}
        {/* <a
          href={user_info.socials.linkedin}
          className="flex gap-4 text-zinc-600 dark:text-zinc-300 hover:dark:text-zinc-300 hover:text-zinc-700 transition-all duration-300 mt-4"
        >
          <FaLinkedin className="self-center text-lg text-blue-800 dark:text-blue-500" />
          <span className="self-center">Follow on Linkedin</span>
        </a> */}
      </div>

      <hr className="mt-6 w-72 border dark:border-zinc-800" />

      {/* =========== EMAIL =========== */}
      <br />
      <span className="self-center text-lg text-blue-800 dark:text-blue-500"></span>
      <a
        href={`mailto:${user_info.main.email}`}
        className="flex mt-6 text-zinc-600 dark:text-zinc-300 hover:dark:text-zinc-300 gap-4 hover:text-zinc-700 transition-all duration-30"
      >
        <TfiAnnouncement className="self-center text-xl text-red-800 dark:text-blue-500" />
        Email
        <MdEmail className="self-center text-xl text-blue-800 dark:text-blue-500" />
        <span>{user_info.main.email}</span>
      </a>
    </section>
  );
}

export default Contact;
