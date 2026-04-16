-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Apr 17, 2026 at 01:52 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `inside_out_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `users_moods`
--

CREATE TABLE `users_moods` (
  `Id` int(11) NOT NULL,
  `name` varchar(50) NOT NULL,
  `Surname` varchar(50) NOT NULL,
  `Mood` varchar(20) NOT NULL,
  `entry_date` date NOT NULL,
  `description` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users_moods`
--

INSERT INTO `users_moods` (`Id`, `name`, `Surname`, `Mood`, `entry_date`, `description`) VALUES
(36, 'Ali', 'aliyev', 'joy', '2026-01-01', 'bbnbnjnj'),
(43, 'testUser', 'test', 'joy', '2026-04-01', 'nbhgjhb');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `users_moods`
--
ALTER TABLE `users_moods`
  ADD PRIMARY KEY (`Id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `users_moods`
--
ALTER TABLE `users_moods`
  MODIFY `Id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=44;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
